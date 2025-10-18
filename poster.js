// Draw romantic poster with only Name + College, watermark '湖北大学'
function drawPoster({name, college, mbti}){
  const canvas = document.getElementById('posterCanvas');
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;

  // bg gradient
  const g = ctx.createLinearGradient(0,0,w,h);
  g.addColorStop(0,'#ffe5ef');
  g.addColorStop(.6,'#f7e9ff');
  g.addColorStop(1,'#e6f0ff');
  ctx.fillStyle = g; ctx.fillRect(0,0,w,h);

  // soft hearts
  function heart(x,y,s,a=0.15){
    ctx.save();
    ctx.translate(x,y); ctx.rotate(-Math.PI/10);
    ctx.scale(s,s);
    ctx.globalAlpha = a;
    ctx.fillStyle = '#ff6f91';
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.bezierCurveTo(-50,-50,-110,30,0,120);
    ctx.bezierCurveTo(110,30,50,-50,0,0);
    ctx.fill();
    ctx.restore();
    ctx.globalAlpha = 1;
  }
  for(let i=0;i<18;i++){
    heart(Math.random()*w, Math.random()*h, 0.6+Math.random()*1.3, 0.05+Math.random()*0.12);
  }

  // title
  ctx.fillStyle = '#2e2a2a';
  ctx.font = '64px ZCOOL XiaoWei, serif';
  ctx.textAlign='center';
  ctx.fillText('MBTI 浪漫测评', w/2, 220);

  // name + college (no labels per your request)
  ctx.font = 'bold 74px ZCOOL XiaoWei, serif';
  ctx.fillText(name, w/2, 380);
  ctx.font = '48px ZCOOL XiaoWei, serif';
  ctx.fillText(college, w/2, 460);

  // mbti badge
  const badgeY = 600;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#ffb6c1';
  ctx.lineWidth = 8;
  roundRect(ctx, w/2-240, badgeY-100, 480, 200, 32, true, true);
  ctx.fillStyle = '#ff6f91';
  ctx.font = 'bold 100px ZCOOL XiaoWei, serif';
  ctx.fillText(mbti, w/2, badgeY+34);

  // footer watermark
  ctx.globalAlpha = .22;
  ctx.fillStyle = '#2e2a2a';
  ctx.textAlign='right';
  ctx.font = '64px ZCOOL XiaoWei, serif';
  ctx.fillText('湖北大学', w-40, h-40);
  ctx.globalAlpha = 1;

  return canvas.toDataURL('image/png');
}

function roundRect(ctx, x, y, w, h, r, fill, stroke) {
  if (typeof r === 'number') {
    r = {tl:r, tr:r, br:r, bl:r};
  }
  ctx.beginPath();
  ctx.moveTo(x + r.tl, y);
  ctx.lineTo(x + w - r.tr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r.tr);
  ctx.lineTo(x + w, y + h - r.br);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r.br, y + h);
  ctx.lineTo(x + r.bl, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r.bl);
  ctx.lineTo(x, y + r.tl);
  ctx.quadraticCurveTo(x, y, x + r.tl, y);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

window.Poster = { drawPoster };
