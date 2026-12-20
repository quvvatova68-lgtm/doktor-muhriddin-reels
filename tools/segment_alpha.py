import mediapipe as mp, numpy as np, cv2, subprocess, os
from mediapipe.tasks.python import vision, BaseOptions
src='/home/user/remotion-studio/public/doctor.mp4'
seg=vision.ImageSegmenter.create_from_options(vision.ImageSegmenterOptions(base_options=BaseOptions(model_asset_path='seg17/selfie.tflite'),output_confidence_masks=True))
cap=cv2.VideoCapture(src); W,H=1920,1080
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgra','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libvpx-vp9','-pix_fmt','yuva420p','-b:v','4M','-deadline','realtime','-cpu-used','8','-row-mt','1','/home/user/remotion-studio/public/doctor_alpha.webm'],stdin=subprocess.PIPE)
prev=None;n=0
while True:
    ok,img=cap.read()
    if not ok: break
    r=seg.segment(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(img,cv2.COLOR_BGR2RGB)))
    m=np.squeeze(r.confidence_masks[0].numpy_view()).astype(np.float32)
    m=cv2.resize(m,(W,H))
    m=prev*0.4+m*0.6 if prev is not None else m
    prev=m
    a=np.clip((m-0.35)/0.3,0,1)
    a=cv2.GaussianBlur(a,(0,0),2.0)
    out=np.dstack([img,(a*255).astype(np.uint8)])
    enc.stdin.write(out.tobytes()); n+=1
enc.stdin.close(); enc.wait(); print('frames',n)
