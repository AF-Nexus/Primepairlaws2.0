const PastebinAPI = require('pastebin-js');
const pastebin = new PastebinAPI('EMWTMkQAVfJa9kM-MRUrxd5Oku1U7pgL'); // Your Pastebin API Key
const { makeid } = require('./id'); // Assuming you have this helper file
const express = require('express');
const fs = require('fs');
let router = express.Router();
const pino = require('pino');
const {
    default: makeWASocket,
    useMultiFileAuthState,
    delay,
    makeCacheableSignalKeyStore,
    Browsers
} = require('@whiskeysockets/baileys');

// Helper function to safely remove a directory
function removeFile(directoryPath) {
    // FIX: Corrected from fs.existsExists to fs.existsSync
    if (fs.existsSync(directoryPath)) {
        fs.rmSync(directoryPath, { recursive: true, force: true });
    }
}

router.get('/', async (req, res) => {
    const id = makeid();
    let num = req.query.number;

    async function startPairingProcess() {
        const sessionPath = './temp/' + id;
        const { state, saveCreds } = await useMultiFileAuthState(sessionPath);
        
        try {
            let sessionSocket = makeWASocket({
                auth: {
                    creds: state.creds,
                    keys: makeCacheableSignalKeyStore(state.keys, pino({ level: 'fatal' }).child({ level: 'fatal' })),
                },
                printQRInTerminal: false,
                logger: pino({ level: 'fatal' }).child({ level: 'fatal' }),
                browser: Browsers.macOS('Chrome') // Using a common browser type
            });

            if (!sessionSocket.authState.creds.registered) {
                await delay(1500);
                if (num) {
                    num = num.replace(/[^0-9]/g, ''); // Sanitize the number
                    const code = await sessionSocket.requestPairingCode(num);
                    if (!res.headersSent) {
                        // Send back the pairing code to the frontend
                        res.send({ code: code?.match(/.{1,4}/g)?.join('-') || code });
                    }
                }
            }

            sessionSocket.ev.on('creds.update', saveCreds);

            sessionSocket.ev.on('connection.update', async (update) => {
                const { connection, lastDisconnect } = update;

                if (connection === 'open') {
                    await delay(5000); // Wait for connection to be fully stable
                    
                    const credsData = fs.readFileSync(`${sessionPath}/creds.json`);
                    const base64Auth = Buffer.from(credsData).toString('base64');

                    try {
                        const pasteUrl = await pastebin.createPaste({
                            text: base64Auth,
                            title: 'EF-PRIME-MD ULTRA Session',
                            format: 'text', // Use text format for base64
                            privacy: 1,      // 1 = unlisted
                            expiration: 'N'  // N = Never
                        });
                        
                        const pasteId = pasteUrl.split('/').pop();
                        const sessionId = `EF-PRIME-MD_${pasteId}`;

                        // --- NEW TWO-MESSAGE SYSTEM FOR EASY COPYING ---

                        // 1. Send the Session ID by itself for a clean copy
                        await sessionSocket.sendMessage(sessionSocket.user.id, { text: sessionId });

                        // 2. Send the detailed, branded instructional message
                        const instructionsMessage = `
> ✅ *Authentication Successful!*

> Welcome to the future of WhatsApp automation.

    *EF-PRIME-MD ULTRA*       


> Your personal Session ID has been sent above.
> Copy it and paste it into your bot's environment variables.

> *Get Started:*
> • *SESSION_ID:* \`${sessionId}\`
> • *Developer:* FRANKKAUMBADEV

> *Community & Support:*
> • *WhatsApp Channel:*
> https://whatsapp.com/channel/0029VbBMv2IDeON5eOz38p1M

> ⚠️ *Security Warning:*
> Treat your Session ID like a password.
> *NEVER* share it with anyone.

> ✨ *Enjoy the ultimate experience.*`;

                        await sessionSocket.sendMessage(sessionSocket.user.id, { text: instructionsMessage });

                    } catch (error) {
                        console.error('Failed to upload session to Pastebin:', error);
                        // Fallback message if Pastebin fails
                        await sessionSocket.sendMessage(sessionSocket.user.id, { text: `Pastebin upload failed. Please contact the developer. Raw session data: \n\n${base64Auth}` });
                    }

                    await delay(100);
                    await sessionSocket.ws.close();
                    return removeFile(sessionPath);

                } else if (connection === 'close' && lastDisconnect?.error?.output?.statusCode !== 401) {
                    await delay(10000);
                    startPairingProcess(); // Retry connection
                }
            });
        } catch (err) {
            console.error('An unexpected error occurred:', err);
            removeFile(sessionPath);
            if (!res.headersSent) {
                res.status(500).send({ code: 'Service Unavailable' });
            }
        }
    }
    
    return await startPairingProcess();
});

module.exports = router;
            if (!Pair_Code_By_Mbuvi_Tech.authState.creds.registered) {
                await delay(1500);
                num = num.replace(/[^0-9]/g, '');
                const code = await Pair_Code_By_Mbuvi_Tech.requestPairingCode(num);
                if (!res.headersSent) {
                    await res.send({ code });
                }
            }

            Pair_Code_By_Mbuvi_Tech.ev.on('creds.update', saveCreds);
            Pair_Code_By_Mbuvi_Tech.ev.on('connection.update', async (s) => {
                const { connection, lastDisconnect } = s;
                if (connection === 'open') {
                    await delay(5000);
                    let data = fs.readFileSync(__dirname + `/temp/${id}/creds.json`);
                    await delay(800);
                    let b64data = Buffer.from(data).toString('base64');
                    let session = await Pair_Code_By_Mbuvi_Tech.sendMessage(Pair_Code_By_Mbuvi_Tech.user.id, { text: 'trashcore~' + b64data });

                    let Mbuvi_MD_TEXT = `
        Thank you for choosing EF-PRIME-MD ULTRA`;

                    await Pair_Code_By_Mbuvi_Tech.sendMessage(Pair_Code_By_Mbuvi_Tech.user.id, { text: Toxic_MD_TEXT }, { quoted: session });

                    await delay(100);
                    await Pair_Code_By_Mbuvi_Tech.ws.close();
                    return await removeFile('./temp/' + id);
                } else if (connection === 'close' && lastDisconnect && lastDisconnect.error && lastDisconnect.error.output.statusCode != 401) {
                    await delay(10000);
                    Mbuvi_MD_PAIR_CODE();
                }
            });
        } catch (err) {
            console.log('Service restarted');
            await removeFile('./temp/' + id);
            if (!res.headersSent) {
                await res.send({ code: 'Service Currently Unavailable' });
            }
        }
    }
    
    return await Mbuvi_MD_PAIR_CODE();
});

module.exports = router;
