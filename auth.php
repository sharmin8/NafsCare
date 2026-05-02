<?php
require 'config.php'; sess(); $a=$_POST['action']??'';
if($a==='register'){
  $n=trim($_POST['name']??'');$e=trim($_POST['email']??'');$p=$_POST['pass']??'';$g=$_POST['gender']??'';
  if(!$n||!$e||strlen($p)<6||!in_array($g,['male','female']))out(false,'সব তথ্য সঠিকভাবে দিন।');
  $s=db()->prepare('SELECT id FROM users WHERE email=?');$s->execute([$e]);
  if($s->fetch())out(false,'এই ইমেইল আগে থেকে আছে।');
  db()->prepare('INSERT INTO users(name,email,password,gender)VALUES(?,?,?,?)')->execute([$n,$e,password_hash($p,PASSWORD_BCRYPT),$g]);
  $id=db()->lastInsertId();$_SESSION['uid']=$id;$_SESSION['name']=$n;$_SESSION['gender']=$g;
  out(true,'ok',['name'=>$n,'gender'=>$g]);
}
if($a==='login'){
  $e=trim($_POST['email']??'');$p=$_POST['pass']??'';
  if(!$e||!$p)out(false,'ইমেইল ও পাসওয়ার্ড দিন।');
  $s=db()->prepare('SELECT * FROM users WHERE email=?');$s->execute([$e]);$u=$s->fetch();
  if(!$u||!password_verify($p,$u['password']))out(false,'ইমেইল বা পাসওয়ার্ড ভুল।');
  $_SESSION['uid']=$u['id'];$_SESSION['name']=$u['name'];$_SESSION['gender']=$u['gender'];
  out(true,'ok',['name'=>$u['name'],'gender'=>$u['gender']]);
}
if($a==='check'){if(!empty($_SESSION['uid']))out(true,'ok',['name'=>$_SESSION['name'],'gender'=>$_SESSION['gender']]);else out(false,'no');}
if($a==='logout'){session_destroy();out(true,'ok');}
