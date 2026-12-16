// Notificações na versão web (D06/I01) — PREPARADO, MAS DESLIGADO.
//
// Para ligar (passo do Kleber, quando autorizar):
// 1. Registrar o app web no Firebase: flutterfire configure --platforms=web
//    (isso cria o bloco "web" em lib/firebase_options.dart).
// 2. No console do Firebase: Configurações do projeto → Cloud Messaging →
//    Certificados push da Web → "Gerar par de chaves" (chave VAPID).
// 3. Copiar abaixo os mesmos valores do bloco "web" do firebase_options.dart
//    e tirar os comentários.
// 4. No app, pedir o token com a chave VAPID:
//    FirebaseMessaging.instance.getToken(vapidKey: '<CHAVE VAPID>')
//    e inscrever no tópico paroquia_todos (feito por um servidor, pois na web
//    subscribeToTopic não existe — pode ser a tarefa diária do D08).
// No iPhone, só funciona com iOS 16.4 ou mais novo e com o app adicionado à
// Tela de Início.
//
// importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
// importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');
//
// firebase.initializeApp({
//   apiKey: '...',
//   appId: '...',
//   messagingSenderId: '...',
//   projectId: 'agenda-paroquial-3b7df',
// });
//
// firebase.messaging();
