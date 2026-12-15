"""Run in repository root with ezdxf 1.4.5. Units and paper sizes in mm."""
from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import ezdxf
from ezdxf.enums import TextEntityAlignment as Align
out=Path('docs/templates')
layers=[
 ('01-OUTLINE',7,50,'Continuous'),('02-THIN',7,25,'Continuous'),
 ('03-CENTER',1,25,'CENTER'),('04-HIDDEN',4,25,'HIDDEN'),
 ('05-DIM',3,25,'Continuous'),('06-HATCH',2,25,'Continuous'),
 ('07-THREAD',6,25,'Continuous'),('08-TEXT',3,25,'Continuous'),
 ('09-FRAME',7,70,'Continuous'),('10-GUIDE',8,13,'Continuous'),
 ('11-TITLE',7,25,'Continuous')]
def build(name,w,h,mode):
 d=ezdxf.new('R2010',units=4)
 m=d.modelspace()
 d.linetypes.add('CENTER',pattern=[24,15,-3,3,-3],description='Center line')
 d.linetypes.add('HIDDEN',pattern=[6,4,-2],description='Hidden line')
 for n,c,l,lt in layers:
  d.layers.add(n,color=c,linetype=lt,lineweight=l,plot=n!='10-GUIDE')
 d.styles.add('MECH-CN',font='simhei.ttf')
 st=d.dimstyles.new('MECH-1-1',dxfattribs=dict(dimtxsty='MECH-CN',dimtxt=3.5,dimasz=2.5,dimgap=1,dimexe=2,dimexo=1,dimtad=1,dimdec=3,dimtdec=3,dimtfac=.7,dimzin=8,dimdsep=46,dimlfac=1,dimscale=1,dimlunit=2,dimtih=0,dimtoh=0,dimtol=0))
 st.copy_to_header(d)
 for k,v in dict(INSUNITS=4,MEASUREMENT=1,LUNITS=2,LUPREC=3,LTSCALE=1,TEXTSTYLE='MECH-CN',TEXTSIZE=3.5,DIMSTYLE='MECH-1-1',CLAYER='01-OUTLINE',LWDISPLAY=1,LIMMIN=(0,0),LIMMAX=(w,h)).items():d.header['$'+k]=v
 def ln(x,y,X,Y,layer='11-TITLE'):m.add_line((x,y),(X,Y),dxfattribs={'layer':layer})
 def txt(x,y,v,size=3,layer='11-TITLE'):m.add_text(v,dxfattribs={'layer':layer,'style':'MECH-CN','height':size}).set_placement((x,y),align=Align.MIDDLE_CENTER)
 def box(x,y,X,Y,layer):m.add_lwpolyline([(x,y),(X,y),(X,Y),(x,Y)],close=True,dxfattribs={'layer':layer})
 if mode!='sw':box(0,0,w,h,'10-GUIDE')
 box(10,10,w-10,h-10,'09-FRAME')
 x=w-190
 ln(x,10,x,50);ln(x,50,w-10,50)
 for i,row in enumerate([('图号','版本','图幅'),('名称','比例','单位'),('材料','质量','页码'),('绘制','校核','日期')]):
  y=40-i*10
  if i<3:ln(x,y,w-10,y)
  for j,start in enumerate([0,80,130]):
   if start:ln(x+start,y,x+start,y+10)
   ln(x+start+16,y,x+start+16,y+10)
   txt(x+start+8,y+5,row[j])
 txt(x+163,45,name);txt(x+163,35,'mm')
 if mode=='check':
  ln(55,178,155,178,'01-OUTLINE');ln(55,161,155,161,'03-CENTER');ln(55,149,155,149,'04-HIDDEN')
  m.add_linear_dim(base=(55,197),p1=(55,178),p2=(155,178),dimstyle='MECH-1-1',dxfattribs={'layer':'05-DIM'}).render()
  txt(105,226,'校验页  /  不保存为样板',5,'08-TEXT')
  txt(105,120,'实线两端应相距 100 mm',4,'08-TEXT')
  txt(105,102,'中心线、虚线应可分辨',4,'08-TEXT')
  txt(105,84,'打印比例 1:1',4,'08-TEXT')
 d.set_modelspace_vport(height=max(h,w)*1.1,center=(w/2,h/2))
 f=out/(dict(ac='AC-',sw='SW-',check='Test-')[mode]+name+'.dxf')
 d.saveas(f)
 r=ezdxf.readfile(f);aud=r.audit()
 assert not aud.errors and not aud.fixes,(f,aud.errors,aud.fixes)
 assert r.units==4 and r.header['$DIMSTYLE']=='MECH-1-1' and r.header['$CLAYER']=='01-OUTLINE'
 assert not r.layers.get('10-GUIDE').dxf.plot
 assert r.dimstyles.get('MECH-1-1').dxf.dimlfac==1
 assert len(r.modelspace().query('DIMENSION'))==int(mode=='check')
 assert len(r.modelspace().query('TEXT[layer=="11-TITLE"]'))==14
 print(f,'OK')
for name,w,h in [('A4',210,297),('A3',420,297)]:
 for mode in ['ac','sw']:build(name,w,h,mode)
build('A4',210,297,'check')
with ZipFile('docs/templates.zip','w',ZIP_DEFLATED) as z:
 for f in sorted(out.iterdir()):z.write(f,f.name)
