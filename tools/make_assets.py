#!/usr/bin/env python3
"""Generate logo.svg, print.png and demo.gif with PIL (deterministic, offline).
Mirrors the real dark UI: wheel hero, accent #e8a33d."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
ROOT=Path(__file__).resolve().parent.parent; A=ROOT/"assets"; A.mkdir(exist_ok=True)
BG=(23, 16, 6); PANEL=(36, 23, 8); ACC=(232, 163, 61); ACC2=(180, 83, 9)
TEXT=(245,240,232); MUTED=(216,207,192)
def font(sz,bold=False):
    p="/usr/share/fonts/truetype/dejavu/DejaVuSans"+("-Bold" if bold else "")+".ttf"
    try: return ImageFont.truetype(p,sz)
    except Exception: return ImageFont.load_default()
(A/"logo.svg").write_text(
 '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">'
 '<rect width="120" height="120" rx="26" fill="#171006"/>'
 '<circle cx="60" cy="60" r="38" fill="none" stroke="#e8a33d" stroke-width="7"/>'
 '<circle cx="60" cy="60" r="12" fill="#b45309"/>'
 '<text x="60" y="112" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#e8a33d">1325</text></svg>\n',encoding="utf-8")
ITEMS=[("Demo highlight 1",88),("Demo highlight 2",76),("Demo highlight 3",64),("Demo highlight 4",52)]
def frame(step):
    img=Image.new("RGB",(1200,750),BG); d=ImageDraw.Draw(img)
    d.rounded_rectangle([36,36,1164,714],28,fill=PANEL,outline=ACC,width=2)
    d.text((70,64),"ARA 1325",font=font(54,True),fill=ACC)
    d.text((70,132),"Traditional Music Curator",font=font(34,True),fill=TEXT)
    d.text((70,182),"A viola wheel that selects and contextualizes traditional music collecti",font=font(21),fill=MUTED)
    # wheel hero motif
    for i in range(6):
        x=820+i*46; d.ellipse([x,70+((step+i)%3)*14,x+34,104+((step+i)%3)*14],outline=ACC,width=4)
    for i,(label,score) in enumerate(ITEMS):
        y=260+i*96; d.rounded_rectangle([70,y,1130,y+76],18,fill=(0,0,0))
        d.text((96,y+14),label,font=font(24,True),fill=TEXT)
        d.text((980,y+12),str(score),font=font(34,True),fill=ACC)
        d.rounded_rectangle([96,y+52,900,y+64],6,fill=(60,60,60))
        d.rounded_rectangle([96,y+52,96+int(804*score/100*(0.55+0.09*step)),y+64],6,fill=ACC)
    d.text((70,672),"EN · PT · ES   127.0.0.1:13250   local & private",font=font(22),fill=MUTED)
    return img
frame(5).save(A/"print.png")
frames=[frame(s) for s in range(6)]
frames[0].save(A/"demo.gif",save_all=True,append_images=frames[1:],duration=260,loop=0)
print("assets ok")
