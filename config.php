<?php
define('DB_HOST','localhost'); define('DB_USER','root'); define('DB_PASS','Sharmin 12#'); define('DB_NAME','namaz_db');
function db(){static $p;if(!$p)$p=new PDO("mysql:host=".DB_HOST.";dbname=".DB_NAME.";charset=utf8mb4",DB_USER,DB_PASS,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);return $p;}
function sess(){if(session_status()===PHP_SESSION_NONE)session_start();}
function out($ok,$msg,$d=[]){header('Content-Type: application/json');echo json_encode(['ok'=>$ok,'msg'=>$msg]+$d);exit;}
function uid(){sess();if(empty($_SESSION['uid']))out(false,'login');return $_SESSION['uid'];}
