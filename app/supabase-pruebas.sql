-- XACOBEUS LOVE · Usuarios de prueba para quedadas (50 cuentas)
-- Pega todo en Supabase › SQL Editor › Run. Se puede ejecutar varias veces: no duplica nada.
-- Cuentas: prueba01@xacobeuslove.com … prueba50@xacobeuslove.com
-- Las cuentas de prueba reciben una contraseña aleatoria que nadie conoce: sirven para ver la app llena, no para entrar con ellas.
do $$
declare
  v_pass text := md5(random()::text || clock_timestamp()::text);
  v_id uuid; v_ids uuid[] := array[]::uuid[]; v_m uuid; r record; k int;
begin
  for r in select * from (values
   (1,'Ana · prueba','f','m','1980-03-13','España','ES · EN','Camino Francés',2,3,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (2,'Tom · prueba','m','f','1963-02-27','Reino Unido','EN','Camino Francés',2,3,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (3,'Lucía · prueba','f','m','1966-06-19','España','ES','Camino Francés',2,1,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (4,'Marco · prueba','m','f','1992-04-02','Italia','IT · EN','Camino Francés',2,1,array['walk'],'Usuario de prueba de Xacobeus Love.'),
   (5,'Sophie · prueba','f','a','1987-07-03','Francia','FR · EN','Camino Francés',2,1,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (6,'Lukas · prueba','m','f','1965-09-14','Alemania','DE · EN','Camino Francés',2,1,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (7,'Yuki · prueba','f','m','1996-02-08','Japón','JA · EN','Camino Francés',2,3,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (8,'Minho · prueba','m','f','2000-10-02','Corea del Sur','KO · EN','Camino Francés',2,3,array['walk'],'Usuario de prueba de Xacobeus Love.'),
   (9,'Wei · prueba','f','m','1997-07-02','China','ZH · EN','Camino Francés',2,1,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (10,'João · prueba','m','a','1962-09-28','Portugal','PT · ES','Camino Francés',2,1,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (11,'Carmen · prueba','f','m','1978-07-05','México','ES','Camino Francés',2,3,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (12,'Diego · prueba','m','f','1967-10-10','Argentina','ES','Camino Francés',2,3,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (13,'Emily · prueba','f','m','1971-02-19','Estados Unidos','EN','Camino Francés',2,3,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (14,'Patrick · prueba','m','f','2000-04-12','Irlanda','EN','Camino Francés',2,1,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (15,'Ingrid · prueba','f','a','1995-12-03','Noruega','NO · EN','Camino Francés',2,3,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (16,'Pieter · prueba','m','f','1963-10-07','Países Bajos','NL · EN','Camino Francés',2,2,array['walk'],'Usuario de prueba de Xacobeus Love.'),
   (17,'Giulia · prueba','f','m','1994-07-25','Italia','IT','Camino Francés',2,2,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (18,'Hans · prueba','m','f','1989-10-15','Alemania','DE','Camino Francés',2,2,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (19,'Camille · prueba','f','m','1979-04-26','Francia','FR','Camino Francés',2,1,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (20,'Rafael · prueba','m','a','1975-02-19','Brasil','PT','Camino Francés',2,2,array['walk'],'Usuario de prueba de Xacobeus Love.'),
   (21,'Marta · prueba','f','m','1993-08-11','España','ES · GL','Camino Francés',2,3,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (22,'Xoán · prueba','m','f','1988-05-20','España','GL · ES','Camino Francés',2,1,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (23,'Olivia · prueba','f','m','1967-09-14','Australia','EN','Camino Francés',2,1,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (24,'Liam · prueba','m','f','1981-03-16','Canadá','EN · FR','Camino Francés',2,2,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (25,'Sakura · prueba','f','a','1962-11-03','Japón','JA','Camino Francés',2,3,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (26,'Jisoo · prueba','f','m','1996-06-11','Corea del Sur','KO','Camino Francés',2,3,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (27,'Chen · prueba','m','f','1982-10-16','China','ZH','Camino Francés',2,3,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (28,'Inês · prueba','f','m','1989-02-27','Portugal','PT · EN','Camino Francés',2,1,array['walk'],'Usuario de prueba de Xacobeus Love.'),
   (29,'Pablo · prueba','m','f','1977-08-23','España','ES · EN','Camino Francés',2,3,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (30,'Elena · prueba','f','a','1964-01-24','España','ES · IT','Camino Francés',2,3,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (31,'Kasia · prueba','f','m','1979-11-19','Polonia','PL · EN','Camino Francés',3,2,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (32,'Jakub · prueba','m','f','1978-12-13','Chequia','CS · EN','Camino Francés',3,2,array['walk'],'Usuario de prueba de Xacobeus Love.'),
   (33,'Anna · prueba','f','m','1961-08-12','Austria','DE · EN','Camino Francés',1,3,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (34,'Matteo · prueba','m','f','1967-08-02','Italia','IT · ES','Camino Francés',1,2,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (35,'Laura · prueba','f','a','1968-12-08','Colombia','ES','Camino Francés',2,2,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (36,'Andrés · prueba','m','f','1991-02-06','Chile','ES','Camino Francés',2,2,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (37,'Grace · prueba','f','m','1995-05-05','Reino Unido','EN','Camino Francés',2,3,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (38,'Noah · prueba','m','f','1977-12-14','Estados Unidos','EN · ES','Camino Francés',2,3,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (39,'Freya · prueba','f','m','1984-04-05','Dinamarca','DA · EN','Camino Francés',1,1,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (40,'Erik · prueba','m','a','1969-04-22','Suecia','SV · EN','Camino Francés',1,1,array['walk'],'Usuario de prueba de Xacobeus Love.'),
   (41,'Nuria · prueba','f','m','1991-10-06','España','ES · CA','Camino Portugués',2,2,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (42,'Jordi · prueba','m','f','1960-03-14','España','CA · ES','Camino Portugués',3,2,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (43,'Aoife · prueba','f','m','1999-10-11','Irlanda','EN','Camino Portugués',1,3,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (44,'Hiro · prueba','m','f','1992-10-21','Japón','JA · EN','Camino Portugués',3,3,array['walk'],'Usuario de prueba de Xacobeus Love.'),
   (45,'Seo-yeon · prueba','f','a','1963-08-28','Corea del Sur','KO · EN','Camino Portugués',3,3,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (46,'Lin · prueba','f','m','1985-07-13','Taiwán','ZH · EN','Camino Portugués',2,1,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (47,'Beatriz · prueba','f','m','1990-11-13','Brasil','PT · ES','Camino Portugués',1,1,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (48,'Miguel · prueba','m','f','1964-04-15','Portugal','PT','Camino Portugués',1,1,array['walk','dine','date'],'Usuario de prueba de Xacobeus Love.'),
   (49,'Claire · prueba','f','m','1981-10-02','Bélgica','FR · NL','Camino Portugués',1,1,array['walk','dine'],'Usuario de prueba de Xacobeus Love.'),
   (50,'Stefan · prueba','m','a','1996-03-18','Suiza','DE · FR','Camino Portugués',1,2,array['walk','dine'],'Usuario de prueba de Xacobeus Love.')
  ) as t(i,name,gender,seek,birth,country,langs,camino,stage,pace,modes,bio) loop
    select id into v_id from auth.users where email = format('prueba%s@xacobeuslove.com', lpad(r.i::text,2,'0'));
    if v_id is null then
      v_id := gen_random_uuid();
      insert into auth.users (instance_id,id,aud,role,email,encrypted_password,email_confirmed_at,raw_app_meta_data,raw_user_meta_data,created_at,updated_at,
        confirmation_token,recovery_token,email_change,email_change_token_new,email_change_token_current,phone_change,phone_change_token,reauthentication_token)
      values ('00000000-0000-0000-0000-000000000000',v_id,'authenticated','authenticated',format('prueba%s@xacobeuslove.com', lpad(r.i::text,2,'0')),
        extensions.crypt(v_pass, extensions.gen_salt('bf')),now(),'{"provider":"email","providers":["email"]}','{}',now(),now(),'','','','','','','','');
      insert into auth.identities (id,user_id,provider_id,identity_data,provider,last_sign_in_at,created_at,updated_at)
      values (gen_random_uuid(),v_id,v_id::text,jsonb_build_object('sub',v_id::text,'email',format('prueba%s@xacobeuslove.com', lpad(r.i::text,2,'0')),'email_verified',true),'email',now(),now(),now());
    end if;
    insert into public.profiles (id,name,gender,seek,birth_date,country,languages,camino,stage,pace,modes,bio,lang,last_seen)
    values (v_id,r.name,r.gender,r.seek,r.birth::date,r.country,r.langs,r.camino,r.stage,r.pace,r.modes,r.bio,'es',now() - (r.i||' minutes')::interval)
    on conflict (id) do update set name=excluded.name,gender=excluded.gender,seek=excluded.seek,birth_date=excluded.birth_date,country=excluded.country,
      languages=excluded.languages,camino=excluded.camino,stage=excluded.stage,pace=excluded.pace,modes=excluded.modes,bio=excluded.bio,last_seen=excluded.last_seen;
    v_ids := v_ids || v_id;
  end loop;

  -- Quedada: Gran quedada: Portomarín → Palas de Rei (50 personas)
  select id into v_m from public.meetups where title = 'Gran quedada: Portomarín → Palas de Rei' and creator_id = v_ids[1];
  if v_m is null then
    insert into public.meetups (creator_id,title,type,place,starts_at,stage) values (v_ids[1],'Gran quedada: Portomarín → Palas de Rei','walk','Puente de Portomarín',(date_trunc('day',now() at time zone 'Europe/Madrid') + interval '1 day 7 hours 30 minutes') at time zone 'Europe/Madrid',2) returning id into v_m;
  end if;
  insert into public.meetup_members (meetup_id,user_id) select v_m, v_ids[x] from unnest(array[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50]) x
    where not exists (select 1 from public.meetup_members mm where mm.meetup_id=v_m and mm.user_id=v_ids[x]);
  if not exists (select 1 from public.meetup_messages where meetup_id=v_m) then
    insert into public.meetup_messages (meetup_id,sender_id,body,created_at) values
      (v_m,v_ids[1],'¡Hola a todos! Qué ganas de caminar juntos 🥾',now() - interval '276 minutes'),
      (v_m,v_ids[8],'Hi everyone! See you at the bridge',now() - interval '270 minutes'),
      (v_m,v_ids[15],'¿Alguien sabe si hay fuentes por el camino?',now() - interval '264 minutes'),
      (v_m,v_ids[22],'Sí, hay varias antes de Gonzar 💧',now() - interval '258 minutes'),
      (v_m,v_ids[29],'Ciao! Io arrivo stasera a Portomarín',now() - interval '252 minutes'),
      (v_m,v_ids[36],'Bonjour, je serai là à 7h30',now() - interval '246 minutes'),
      (v_m,v_ids[43],'Guten Morgen! Ich komme auch mit',now() - interval '240 minutes'),
      (v_m,v_ids[50],'¿Salimos puntuales a las 7:30?',now() - interval '234 minutes'),
      (v_m,v_ids[7],'Yes, 7:30 sharp please 🙏',now() - interval '228 minutes'),
      (v_m,v_ids[14],'よろしくお願いします！',now() - interval '222 minutes'),
      (v_m,v_ids[21],'저도 참여할게요!',now() - interval '216 minutes'),
      (v_m,v_ids[28],'大家好，我也去 🙂',now() - interval '210 minutes'),
      (v_m,v_ids[35],'Olá! Vou levar frontal, ainda é escuro',now() - interval '204 minutes'),
      (v_m,v_ids[42],'Buena idea, a esa hora aún no amanece',now() - interval '198 minutes'),
      (v_m,v_ids[49],'Do we stop for breakfast in Gonzar?',now() - interval '192 minutes'),
      (v_m,v_ids[6],'Café en Ventas de Narón, que está a mitad',now() - interval '186 minutes'),
      (v_m,v_ids[13],'Perfecto ☕',now() - interval '180 minutes'),
      (v_m,v_ids[20],'Somos muchos, ¿hacemos dos grupos según ritmo?',now() - interval '174 minutes'),
      (v_m,v_ids[27],'Buena idea: ritmo tranquilo y ritmo rápido',now() - interval '168 minutes'),
      (v_m,v_ids[34],'I''m in the slow group 😅',now() - interval '162 minutes'),
      (v_m,v_ids[41],'Yo en el rápido',now() - interval '156 minutes'),
      (v_m,v_ids[48],'Nos esperamos todos en Palas de Rei para comer',now() - interval '150 minutes'),
      (v_m,v_ids[5],'¿Alguien tiene tiritas para ampollas?',now() - interval '144 minutes'),
      (v_m,v_ids[12],'Yo llevo botiquín, sin problema',now() - interval '138 minutes'),
      (v_m,v_ids[19],'Thanks! 🙌',now() - interval '132 minutes'),
      (v_m,v_ids[26],'Mañana dan algo de lluvia, llevad chubasquero ☔',now() - interval '126 minutes'),
      (v_m,v_ids[33],'Gracias por el aviso',now() - interval '120 minutes'),
      (v_m,v_ids[40],'Who has a spare poncho?',now() - interval '114 minutes'),
      (v_m,v_ids[47],'Tengo uno de sobra',now() - interval '108 minutes'),
      (v_m,v_ids[4],'¿El punto de encuentro es al principio del puente?',now() - interval '102 minutes'),
      (v_m,v_ids[11],'Sí, en el lado del pueblo',now() - interval '96 minutes'),
      (v_m,v_ids[18],'Ich bin ein bisschen langsam, ist das okay?',now() - interval '90 minutes'),
      (v_m,v_ids[25],'Claro, nadie se queda atrás 💚',now() - interval '84 minutes'),
      (v_m,v_ids[32],'Je cherche une place en albergue à Palas',now() - interval '78 minutes'),
      (v_m,v_ids[39],'El albergue municipal suele tener plazas',now() - interval '72 minutes'),
      (v_m,v_ids[46],'Llego tarde, salgo 7:45 y os alcanzo',now() - interval '66 minutes'),
      (v_m,v_ids[3],'No problem, we walk slowly at the start',now() - interval '60 minutes'),
      (v_m,v_ids[10],'¿Cuántos kilómetros son en total?',now() - interval '54 minutes'),
      (v_m,v_ids[17],'Unos 25 km',now() - interval '48 minutes'),
      (v_m,v_ids[24],'Uff, a por ellos 💪',now() - interval '42 minutes'),
      (v_m,v_ids[31],'Buen Camino a todos 🐚',now() - interval '36 minutes'),
      (v_m,v_ids[38],'Buen Camino! 🐚',now() - interval '30 minutes'),
      (v_m,v_ids[45],'Foto de grupo en el mojón del km 90 📸',now() - interval '24 minutes'),
      (v_m,v_ids[2],'¡Hecho!',now() - interval '18 minutes'),
      (v_m,v_ids[9],'Ya estoy en el puente 👋',now() - interval '12 minutes'),
      (v_m,v_ids[16],'¡Vamos allá!',now() - interval '6 minutes');
  end if;

  -- Quedada: Cena de peregrinos en Palas de Rei (25 personas)
  select id into v_m from public.meetups where title = 'Cena de peregrinos en Palas de Rei' and creator_id = v_ids[2];
  if v_m is null then
    insert into public.meetups (creator_id,title,type,place,starts_at,stage) values (v_ids[2],'Cena de peregrinos en Palas de Rei','dine','Plaza del Concello, Palas de Rei',(date_trunc('day',now() at time zone 'Europe/Madrid') + interval '1 day 20 hours 30 minutes') at time zone 'Europe/Madrid',2) returning id into v_m;
  end if;
  insert into public.meetup_members (meetup_id,user_id) select v_m, v_ids[x] from unnest(array[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25]) x
    where not exists (select 1 from public.meetup_members mm where mm.meetup_id=v_m and mm.user_id=v_ids[x]);
  if not exists (select 1 from public.meetup_messages where meetup_id=v_m) then
    insert into public.meetup_messages (meetup_id,sender_id,body,created_at) values
      (v_m,v_ids[1],'Uff, a por ellos 💪',now() - interval '60 minutes'),
      (v_m,v_ids[8],'Hi everyone! See you at the bridge',now() - interval '54 minutes'),
      (v_m,v_ids[15],'Ciao! Io arrivo stasera a Portomarín',now() - interval '48 minutes'),
      (v_m,v_ids[22],'Buena idea, a esa hora aún no amanece',now() - interval '42 minutes'),
      (v_m,v_ids[4],'¡Vamos allá!',now() - interval '36 minutes'),
      (v_m,v_ids[11],'Thanks! 🙌',now() - interval '30 minutes'),
      (v_m,v_ids[18],'よろしくお願いします！',now() - interval '24 minutes'),
      (v_m,v_ids[25],'Perfecto ☕',now() - interval '18 minutes'),
      (v_m,v_ids[7],'¿Alguien tiene tiritas para ampollas?',now() - interval '12 minutes'),
      (v_m,v_ids[14],'Yo llevo botiquín, sin problema',now() - interval '6 minutes');
  end if;

  -- Quedada: Pulpo en Melide (12 personas)
  select id into v_m from public.meetups where title = 'Pulpo en Melide' and creator_id = v_ids[5];
  if v_m is null then
    insert into public.meetups (creator_id,title,type,place,starts_at,stage) values (v_ids[5],'Pulpo en Melide','dine','Pulpería en la Rúa Principal, Melide',(date_trunc('day',now() at time zone 'Europe/Madrid') + interval '2 days 13 hours 30 minutes') at time zone 'Europe/Madrid',3) returning id into v_m;
  end if;
  insert into public.meetup_members (meetup_id,user_id) select v_m, v_ids[x] from unnest(array[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]) x
    where not exists (select 1 from public.meetup_members mm where mm.meetup_id=v_m and mm.user_id=v_ids[x]);
  if not exists (select 1 from public.meetup_messages where meetup_id=v_m) then
    insert into public.meetup_messages (meetup_id,sender_id,body,created_at) values
      (v_m,v_ids[5],'Sí, en el lado del pueblo',now() - interval '60 minutes'),
      (v_m,v_ids[12],'¿Salimos puntuales a las 7:30?',now() - interval '54 minutes'),
      (v_m,v_ids[7],'Ya estoy en el puente 👋',now() - interval '48 minutes'),
      (v_m,v_ids[14],'Ich bin ein bisschen langsam, ist das okay?',now() - interval '42 minutes'),
      (v_m,v_ids[9],'¿El punto de encuentro es al principio del puente?',now() - interval '36 minutes'),
      (v_m,v_ids[16],'¡Vamos allá!',now() - interval '30 minutes'),
      (v_m,v_ids[11],'Buen Camino a todos 🐚',now() - interval '24 minutes'),
      (v_m,v_ids[6],'I''m in the slow group 😅',now() - interval '18 minutes'),
      (v_m,v_ids[13],'Bonjour, je serai là à 7h30',now() - interval '12 minutes'),
      (v_m,v_ids[8],'よろしくお願いします！',now() - interval '6 minutes');
  end if;

  -- Quedada: Salida al amanecer desde Sarria (8 personas)
  select id into v_m from public.meetups where title = 'Salida al amanecer desde Sarria' and creator_id = v_ids[30];
  if v_m is null then
    insert into public.meetups (creator_id,title,type,place,starts_at,stage) values (v_ids[30],'Salida al amanecer desde Sarria','walk','Iglesia de Santa Mariña, Sarria',(date_trunc('day',now() at time zone 'Europe/Madrid') + interval '2 days 6 hours 45 minutes') at time zone 'Europe/Madrid',1) returning id into v_m;
  end if;
  insert into public.meetup_members (meetup_id,user_id) select v_m, v_ids[x] from unnest(array[30, 31, 32, 33, 34, 35, 36, 37]) x
    where not exists (select 1 from public.meetup_members mm where mm.meetup_id=v_m and mm.user_id=v_ids[x]);
  if not exists (select 1 from public.meetup_messages where meetup_id=v_m) then
    insert into public.meetup_messages (meetup_id,sender_id,body,created_at) values
      (v_m,v_ids[30],'Guten Morgen! Ich komme auch mit',now() - interval '60 minutes'),
      (v_m,v_ids[37],'Nos esperamos todos en Palas de Rei para comer',now() - interval '54 minutes'),
      (v_m,v_ids[36],'Perfecto ☕',now() - interval '48 minutes'),
      (v_m,v_ids[35],'Sí, en el lado del pueblo',now() - interval '42 minutes'),
      (v_m,v_ids[34],'저도 참여할게요!',now() - interval '36 minutes'),
      (v_m,v_ids[33],'Je cherche une place en albergue à Palas',now() - interval '30 minutes'),
      (v_m,v_ids[32],'Hi everyone! See you at the bridge',now() - interval '24 minutes'),
      (v_m,v_ids[31],'Buena idea, a esa hora aún no amanece',now() - interval '18 minutes'),
      (v_m,v_ids[30],'Buen Camino a todos 🐚',now() - interval '12 minutes'),
      (v_m,v_ids[37],'Yo llevo botiquín, sin problema',now() - interval '6 minutes');
  end if;

  -- Quedada: Camino Portugués: Tui → O Porriño (15 personas)
  select id into v_m from public.meetups where title = 'Camino Portugués: Tui → O Porriño' and creator_id = v_ids[41];
  if v_m is null then
    insert into public.meetups (creator_id,title,type,place,starts_at,stage) values (v_ids[41],'Camino Portugués: Tui → O Porriño','walk','Catedral de Tui',(date_trunc('day',now() at time zone 'Europe/Madrid') + interval '3 days 8 hours') at time zone 'Europe/Madrid',1) returning id into v_m;
  end if;
  insert into public.meetup_members (meetup_id,user_id) select v_m, v_ids[x] from unnest(array[41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 1, 2, 3, 4, 5]) x
    where not exists (select 1 from public.meetup_members mm where mm.meetup_id=v_m and mm.user_id=v_ids[x]);
  if not exists (select 1 from public.meetup_messages where meetup_id=v_m) then
    insert into public.meetup_messages (meetup_id,sender_id,body,created_at) values
      (v_m,v_ids[41],'よろしくお願いします！',now() - interval '60 minutes'),
      (v_m,v_ids[48],'Ya estoy en el puente 👋',now() - interval '54 minutes'),
      (v_m,v_ids[5],'El albergue municipal suele tener plazas',now() - interval '48 minutes'),
      (v_m,v_ids[47],'Hi everyone! See you at the bridge',now() - interval '42 minutes'),
      (v_m,v_ids[4],'Je cherche une place en albergue à Palas',now() - interval '36 minutes'),
      (v_m,v_ids[46],'I''m in the slow group 😅',now() - interval '30 minutes'),
      (v_m,v_ids[3],'Bonjour, je serai là à 7h30',now() - interval '24 minutes'),
      (v_m,v_ids[45],'Perfecto ☕',now() - interval '18 minutes'),
      (v_m,v_ids[2],'Buen Camino! 🐚',now() - interval '12 minutes'),
      (v_m,v_ids[44],'Yo llevo botiquín, sin problema',now() - interval '6 minutes');
  end if;

  raise notice 'Listo: % cuentas de prueba y % quedadas', array_length(v_ids,1), 5;
end $$;
