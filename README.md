# CODE REQUESTS

> *"Virtualization! Transfer Lyoko! Go!"* Welcome to the **CODE REQUESTS**, a lightweight, Full-Stack monolith application designed to destroy XANA's most vicious monster: **The Browser CORS Policy Blockade** and **Unability to test your routes before lauching an API**. (Sorry, I try my best to in the character)

Built with Node.js (Express) and Axios, this application serves a responsive retro-futuristic terminal interface inspired by Jeremy Belpois' Supercomputer terminal from *Code Lyoko*. 
Those who know know ! The Gs !

It bypasses frontend CORS restrictions by routing the API request through a server-side proxy network (an express app, nothing grandiose).

---

## 🧭 Why does this exist?
You know the drill. 
You are working, developing and testing a brand new API project. You write a beautiful frontend `fetch` request, hit execute, and boom... **CORS Error**. 
Your browser acts like an overprotective Jim Moralès (*"I'd rather not talk about it! Again, Those who know know"*), blocking your request from hitting the server.

Instead of changing your API's production security headers or messing with clunky browser extensions, this project virtualizes a local Supercomputer proxy. 
Because server-to-server communication is exempt from CORS policies, your requests will always slip past the digital digital scanner undetected.

---

## 🛠️ Features
- **Total CORS Annihilation**: Send requests to localhost or any remote API without ever seeing a CORS block again.
- **Full HTTP Method Suite**: Easily toggle between `GET`, `POST`, `PUT`, and `DELETE`.
- **Dynamic Header & Parameter Management**: Add custom authorization tokens, Content-Types, or data objects using an intuitive Key-Value grid.
- **Raw Body Editing**: Perfect for testing complex JSON inputs.
- **XANA Eye Synchronization Loader**: Watch the iconic eye spin and scan while your proxy transit takes place. (*"I try my best ok!"*)
- **100% Mobile Responsive**: Kept safe from visual layout bugs with mobile-friendly scrollable tables. Perfect for testing APIs straight from your smartphone (*"Even if they hadn't smartphones"*).

---

## ⚡ Quick Start

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your sector (your local computer).

### 2. Virtualization Protocol (Installation)
Clone or extract the project directory into your workspace, open your favorite terminal, and run:
```bash
npm install
```

### 3. Activate the Supercomputer (Launch)
Build andBoot up the backend server:
``` bash
npm run build && npm run start
```
If you prefer dev:
``` bash
npm run dev
```

### 4. Access the Terminal
Open your web browser and navigate to the heart of the laboratory:
👉 http://localhost:3000
Input your target API URL, select your method, and hit TRANSFER, and so on!

---

## 📁 Architecture File-Tree
```plaintext
lyoko-terminal-express/
├── package.json          # Node dependencies & start scripts
├── server.js             # Express Backend (The Proxy Supercomputer Mapped to /api/proxy)
└── public/
    └── index.html        # Front-End Terminal User Interface (Code Requests Look)
```

---

## What's Next? (Update ? Project ?)
Why not a winx club based project? I don't know, like, get ready to unlock your API's Charmix or Enchantix parameters? what's your opinion? Have you some ideas ? I would be happy .

## License
Created as a local helper tool for API project virtualization and testing. 
Feel free to play with it, no cap.
Modify, expand, or add more towers to the network, we vibe.

### Disclaimer: I'm NOT affiliated with Antefilms/MoonScoop. No real towers were deactivated in the making of this API tester. If your terminal starts glowing red and spiders crawl out of your keyboard, I'm out of the loop. I am not the drama, period, Gs.
