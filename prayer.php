<?php
require 'config.php'; $u=uid(); $a=$_POST['action']??'';
if($a==='get'){
  $s=db()->prepare('SELECT prayer,status FROM prayers WHERE user_id=? AND date=?');
  $s->execute([$u,date('Y-m-d')]);
  $r=['fajr'=>null,'dhuhr'=>null,'asr'=>null,'maghrib'=>null,'isha'=>null];
  foreach($s->fetchAll()as $x)$r[$x['prayer']]=$x['status'];
  out(true,'ok',['prayers'=>$r]);
}
if($a==='update'){
  $pr=$_POST['prayer']??'';$st=$_POST['status']??'';
  if(!in_array($pr,['fajr','dhuhr','asr','maghrib','isha'])||!in_array($st,['done','missed','period']))out(false,'ভুল');
  db()->prepare('INSERT INTO prayers(user_id,date,prayer,status)VALUES(?,?,?,?)ON DUPLICATE KEY UPDATE status=VALUES(status)')->execute([$u,date('Y-m-d'),$pr,$st]);
  out(true,'ok');
}
if($a==='period'){
  $days=intval($_POST['days']??0);
  if($days<1||$days>10)out(false,'ভুল');
  $s=db()->prepare('INSERT INTO prayers(user_id,date,prayer,status)VALUES(?,?,?,"period")ON DUPLICATE KEY UPDATE status="period"');
  foreach(['fajr','dhuhr','asr','maghrib','isha']as $p)
    for($i=0;$i<$days;$i++)$s->execute([$u,date('Y-m-d',strtotime("+$i days")),$p]);
  out(true,'ok');
}
