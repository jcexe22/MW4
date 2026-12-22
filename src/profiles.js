// Stable save and pose-sheet IDs. Match tuning is in arcade units only.
// Name, magazine, damage, interval (ms), reload, kick, spread, finish, shape,
// effective distance, held speed, fire cycle, splash radius.
const profiles={
  0:['M4A1',30,28,105,1.88,14,8,'4b5656',0,29,1,'Auto'],
  5:['M16A4',30,32,81,1.92,13,6,'41494b',5,36,.98,'3-burst'],
  8:['AK-47',28,35,125,2.12,22,11,'8f4d2d',8,28,.96,'Auto'],
 11:['UMP45',25,26,99,1.54,13,12,'525960',2,20,1.04,'Auto'],
 13:['P90',50,16,65,1.98,7,16,'5e674b',7,15,1.08,'Auto'],
 15:['MP5',36,19,69,1.44,9,14,'333a41',5,18,1.058,'Auto'],
 20:['L86 LSW',48,29,109,2.28,14,9,'637052',3,33,.89,'Auto'],
 21:['RPD',70,33,129,2.94,18,11,'95603b',8,34,.83,'Auto'],
 25:['M249 SAW',75,26,92,3.08,16,12,'917f5c',5,30,.8,'Auto'],
 30:['Intervention',12,71,445,2.13,27,8,'625a4a',0,47,.92,'Single'],
 31:['Barrett .50cal',8,88,550,2.71,38,11,'515c5f',2,51,.84,'Single'],
 33:['M21 EBR',16,46,246,1.99,23,10,'4e5550',4,41,.951,'Single'],
 40:['USP .45',12,34,200,1.12,12,14,'484f54',0,17,1.06,'Single'],
 42:['M9',15,27,156,1.13,8,12,'404649',5,15,1.09,'Single'],
 49:['Sig P226',13,32,192,1.17,10,13,'8a9290',6,19,1.07,'Single'],
 60:['SPAS-12',8,92,560,2.07,28,41,'474f50',5,8,.92,'Single'],
 61:['AA-12',12,47,246,2.56,18,47,'606b59',7,6,.87,'Auto'],
 64:['M1014',7,67,404,2.13,23,38,'363f42',6,10,.94,'Single'],
 70:['AT4-HS',1,116,980,2.26,33,12,'657453',0,35,.69,'Single',3.9],
 71:['Thumper',1,102,735,1.58,22,16,'865333',8,25,.82,'Single',3.3],
 74:['RPG-7',2,111,1060,2.48,34,15,'8b5932',4,32,.65,'Single',4.4]
}
const weaponIds=Object.keys(profiles).map(Number)
const slotFor=id=>id>=40?1:0
const statLabels=['Accuracy','Damage','Range','Fire rate','Mobility','Control']
