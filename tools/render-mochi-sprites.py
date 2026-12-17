"""Original, hand-drawn 40x35 pixel sprites for the lavender Mochi mascot."""
from PIL import Image, ImageDraw
from pathlib import Path
import tempfile
root = Path(__file__).resolve().parent.parent
out = root / 'dist/assets' if (root / 'dist/assets').is_dir() else root / 'assets'
O='#1e172e'; F='#c4adf1'; S='#9180c9'; H='#e8dcff'; P='#ea9fc9'; D='#2a2244'; R='#d68cbd'; Y='#f9d59a'; T='#b57955'
def canvas():
    im=Image.new('RGBA',(40,35));return im,ImageDraw.Draw(im)
def shape(d,points,color): d.polygon(points,fill=color)
def box(d,x1,y1,x2,y2,color): d.rectangle((x1,y1,x2,y2),fill=color)
def sitting(d, head_y=0):
    # Tail, body, head and paws. Deliberately hard pixel edges.
    shape(d,[(29,18),(33,14),(35,14),(35,16),(38,16),(39,20),(38,26),(35,30),(31,32),(28,30)],O)
    shape(d,[(32,19),(34,17),(36,18),(37,20),(37,24),(34,28),(31,30),(30,28)],S)
    box(d,34,18,36,19,H)
    shape(d,[(11,17),(29,17),(33,23),(33,30),(30,33),(11,33),(9,30),(9,24)],O)
    shape(d,[(12,18),(28,18),(31,23),(31,30),(29,31),(12,31),(11,29),(11,24)],F)
    box(d,15,26,26,30,H)
    # Big pointed ears, lavender head and pink inner ears.
    shape(d,[(10,2),(12,2),(19,8),(25,8),(31,2),(33,2),(34,5),(32,12),(33,18),(31,23),(26,25),(14,25),(9,22),(8,18),(10,12),(9,6)],O)
    shape(d,[(11,5),(12,4),(19,11),(25,11),(31,5),(32,4),(31,13),(31,18),(30,21),(26,23),(14,23),(11,21),(10,18),(12,12)],F)
    shape(d,[(12,5),(16,9),(17,11),(13,11)],P);shape(d,[(31,5),(27,9),(26,11),(30,11)],P)
    box(d,11,21,14,21,R);box(d,27,21,30,21,R)
    box(d,7,19,10,19,H);box(d,31,19,34,19,H)
    box(d,12,29,16,31,S);box(d,26,29,30,31,S)
def feeding(frame):
    im,d=canvas();sitting(d)
    # Squinty delighted eyes and little open chewing mouth.
    for x in (14,25):
        box(d,x,16,x+3,16,D);box(d,x-1,17,x,17,D);box(d,x+3,17,x+4,17,D)
    box(d,20,19,22,19,P);box(d,20,20,22,21,D)
    # Front paws hold a star-shaped biscuit; second frame has a bite missing.
    shape(d,[(16,24),(18,21),(20,22),(22,19),(24,22),(27,23),(25,26),(25,29),(22,28),(19,29),(19,26)],O)
    shape(d,[(18,24),(21,23),(22,21),(23,23),(25,24),(24,25),(24,27),(22,26),(20,27),(20,25)],Y)
    box(d,21,24,21,24,T);box(d,23,25,23,25,T)
    if frame:
        box(d,23,21,25,23,F);box(d,24,23,25,24,T);box(d,28,22,28,22,Y);box(d,30,24,30,24,Y)
    shape(d,[(13,24),(16,23),(18,24),(18,27),(16,28),(13,27)],O)
    box(d,14,24,16,26,F);shape(d,[(26,23),(29,24),(29,27),(26,28),(24,26),(24,25)],O);box(d,26,24,28,26,F)
    return im
def sleep(frame):
    im,d=canvas()
    # Curled-up side silhouette and wrapped tail, with a resting paw.
    shape(d,[(10,26),(11,21),(17,18),(28,18),(33,20),(36,24),(37,28),(34,32),(10,32),(6,29),(5,26)],O)
    shape(d,[(12,25),(13,21),(18,20),(28,20),(32,22),(35,25),(35,28),(33,30),(11,30),(8,28),(8,26)],F)
    shape(d,[(29,22),(33,23),(35,26),(34,29),(26,30),(22,29),(22,27),(28,27),(29,25)],S)
    box(d,24,28,31,29,H)
    # Head rests on the floor, ears upright, eyes closed, little smile.
    shape(d,[(4,16),(5,10),(7,10),(13,15),(17,15),(21,11),(23,11),(24,15),(23,21),(24,25),(20,29),(7,29),(4,26),(3,21)],O)
    shape(d,[(6,13),(7,12),(13,18),(17,18),(21,13),(22,14),(21,21),(22,25),(19,27),(8,27),(6,25),(5,21),(7,17)],F)
    shape(d,[(7,14),(10,17),(8,18)],P);shape(d,[(21,14),(18,18),(21,18)],P)
    box(d,8,23,11,23,D);box(d,9,22,10,22,D);box(d,16,23,19,23,D);box(d,17,22,18,22,D)
    box(d,13,24,14,24,P);box(d,13,25,15,25,D);box(d,6,25,8,25,R);box(d,19,25,21,25,R)
    box(d,11,27,17,28,H)
    # Sleep marks float above, in two alternate positions.
    x,y=(28,7) if not frame else (29,4)
    box(d,x,y,x+4,y,H);box(d,x+3,y+1,x+3,y+1,H);box(d,x+2,y+2,x+2,y+2,H);box(d,x+1,y+3,x+1,y+3,H);box(d,x,y+4,x+4,y+4,H)
    box(d,25,13,27,13,P);box(d,26,14,26,14,P);box(d,25,15,27,15,P)
    return im
def play(frame):
    im,d=canvas();sitting(d)
    # Wide sparkling eyes and excited mouth.
    box(d,13,15,17,20,D);box(d,25,15,29,20,D)
    box(d,14,15,15,16,H);box(d,26,15,27,16,H);box(d,16,19,16,19,H);box(d,28,19,28,19,H)
    box(d,20,19,22,19,P);box(d,20,20,22,22,D);box(d,21,22,21,22,P)
    # A lifted paw reaches for a little pink yarn ball.
    shape(d,[(29,23),(34,19),(36,20),(37,23),(34,26),(30,28),(28,27)],O)
    shape(d,[(30,24),(34,21),(35,21),(35,23),(32,25),(30,26)],F);box(d,34,21,35,22,H)
    bx,by=(34,11) if frame==0 else (34,8)
    shape(d,[(bx-3,by-2),(bx+1,by-3),(bx+4,by-1),(bx+4,by+2),(bx+1,by+4),(bx-2,by+3),(bx-4,by+1)],O)
    shape(d,[(bx-2,by-1),(bx+1,by-2),(bx+3,by),(bx+3,by+2),(bx+1,by+3),(bx-1,by+2),(bx-3,by+1)],P)
    box(d,bx,by-1,bx,by+1,H);box(d,bx+1,by+1,bx+2,by+1,R)
    # Little sparkle over left shoulder.
    box(d,5,10,5,14,Y);box(d,3,12,7,12,Y)
    return im
names=[]
for pose, render in [('eat',feeding),('sleep',sleep),('play',play)]:
    for n in range(2):
        name=f'mochi-{pose}-{n+1}.png'
        render(n).save(out/name);names.append(name)
# Asset contact sheet for inspection only.
sheet=Image.new('RGBA',(40*3,35*2),(52,43,70,255))
for i,name in enumerate(names):
    row=i%2;col=i//2;sheet.alpha_composite(Image.open(out/name),(col*40,row*35))
sheet.resize((840,490),Image.Resampling.NEAREST).convert('RGB').save(Path(tempfile.gettempdir()) / 'mochi-poses.png')
# New original finishing pose: empty paws, delighted eyes, a few crumbs.
im,d=canvas();sitting(d)
for x in (14,25):
    box(d,x,16,x+3,16,D);box(d,x-1,17,x,17,D);box(d,x+3,17,x+4,17,D)
box(d,20,19,22,19,P);box(d,20,20,22,22,D);box(d,21,22,21,22,P)
shape(d,[(13,24),(16,23),(19,25),(19,28),(16,29),(13,27)],O);box(d,14,24,17,27,F)
shape(d,[(26,23),(29,24),(29,27),(26,29),(23,27),(23,25)],O);box(d,25,24,28,27,F)
box(d,20,26,20,26,Y);box(d,22,29,22,29,Y);box(d,29,23,29,23,Y)
im.save(out/'mochi-eat-3.png')
# Crystal Cat: a separate, larger original transparent sprite.
# Keep ears, wizard hat, face, paws, and orb visually distinct.
im=Image.new('RGBA',(48,48));d=ImageDraw.Draw(im)
# Tail and body
shape(d,[(33,29),(39,24),(42,24),(42,27),(45,27),(45,35),(42,40),(37,44),(33,44),(31,40)],O)
shape(d,[(35,31),(39,27),(41,27),(43,30),(43,35),(40,39),(36,42),(34,41)],S)
box(d,40,28,42,30,H)
shape(d,[(13,31),(34,31),(38,36),(38,42),(34,45),(13,45),(10,43),(10,37)],O)
shape(d,[(14,32),(33,32),(36,37),(36,41),(33,43),(14,43),(12,41),(12,37)],F)
box(d,17,39,30,42,H)
# Cat face and both ears protruding naturally on each side of the hat brim
shape(d,[(7,15),(10,15),(17,21),(28,21),(35,15),(38,15),(39,19),(37,25),(38,31),(35,35),(29,37),(16,37),(10,34),(8,30),(9,24),(7,19)],O)
shape(d,[(9,17),(10,17),(17,24),(28,24),(36,17),(37,18),(35,25),(36,30),(34,33),(29,35),(16,35),(12,33),(10,30),(11,24)],F)
shape(d,[(10,18),(15,22),(12,23)],P);shape(d,[(36,18),(31,22),(34,23)],P)
# Wizard hat is above the face, with its own pointed silhouette and a wide curved brim.
shape(d,[(13,19),(16,17),(19,12),(24,5),(29,1),(35,2),(35,5),(31,5),(29,8),(30,12),(33,17),(38,19),(38,23),(13,23),(11,21)],O)
shape(d,[(15,19),(18,18),(21,12),(25,6),(29,3),(33,3),(30,4),(27,8),(28,13),(31,18),(35,20),(35,21),(14,21)],'#594379')
shape(d,[(21,12),(25,6),(29,3),(30,3),(26,8),(25,14),(23,17),(20,17)],'#9180c9')
box(d,17,18,32,19,P);box(d,23,18,26,20,'#f9d59a');box(d,24,19,25,19,'#594379')
# Small moon and glint on the hat.
shape(d,[(26,9),(24,10),(24,12),(26,13),(28,12),(26,12),(25,11)],Y)
box(d,30,15,30,17,H);box(d,29,16,31,16,H)
# Expressive eyes, nose, whiskers and rosy cheeks
for x in (15,28):
    box(d,x,26,x+3,30,D);box(d,x,26,x+1,27,H)
box(d,22,30,24,30,P);box(d,22,31,24,31,D)
box(d,11,31,14,31,R);box(d,32,31,35,31,R)
box(d,6,29,10,29,H);box(d,36,29,40,29,H)
# Both paws rest against a generous crystal ball, with curved glass highlights.
shape(d,[(11,35),(14,33),(17,35),(17,40),(14,42),(11,40)],O);box(d,12,35,15,39,F)
shape(d,[(32,33),(35,35),(36,39),(33,42),(30,40),(30,35)],O);box(d,32,35,34,39,F)
shape(d,[(19,32),(27,32),(31,35),(32,39),(30,43),(27,44),(19,44),(16,42),(15,38),(16,35)],O)
shape(d,[(19,34),(27,34),(29,36),(30,39),(28,42),(19,42),(17,40),(17,36)],'#8c79d2')
shape(d,[(19,35),(25,35),(28,37),(28,39),(26,41),(20,41),(18,39),(18,37)],'#b4a0ee')
box(d,19,35,21,35,H);box(d,18,36,18,37,H)
box(d,24,36,24,40,Y);box(d,22,38,26,38,Y);box(d,24,38,24,38,H)
box(d,28,40,28,40,H);box(d,20,40,20,40,'#e8dcff')
shape(d,[(17,43),(29,43),(30,45),(29,46),(17,46),(16,45)],O);box(d,18,44,28,45,'#b57955');box(d,19,44,27,44,Y)
# A tiny star decorates the space beside the hat, not the cat's silhouette.
box(d,5,7,5,11,Y);box(d,3,9,7,9,Y);box(d,41,11,41,13,H);box(d,40,12,42,12,H)
im.save(out/'crystal-mochi.png')
im.resize((384,384),Image.Resampling.NEAREST).save(Path(tempfile.gettempdir()) / 'crystal-mochi-preview.png')
