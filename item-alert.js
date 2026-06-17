// ==UserScript==
// @name ChibiQuest Item Alert
// @namespace http://tampermonkey.net/
// @Version 1.1
// @description 持ち物満杯通知
// @match https://bt.chibiquest.net/*
// @grant none
// ==/UserScript==

(function () {
'use strict';

const WEBHOOK_URL = "_your URL_";

let notified = false;

setInterval(() => {

    const full = document.body.innerText.includes("持ち物がいっぱいです");

    if (full && !notified) {

        notified = true;

        fetch(WEBHOOK_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                content: "🔔 チビクエ通知\n持ち物がいっぱいです！"
            })
        });

    } else if (!full) {

        // メッセージが消えたら通知可能状態に戻す
        notified = false;

    }

}, 3000);
})();
