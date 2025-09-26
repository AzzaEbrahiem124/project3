

    
function addCopyHandler(btnId, msgId) {
    document.getElementById(btnId).addEventListener('click', function () {
        var msg = document.getElementById(msgId);
        msg.style.display = 'block';
        setTimeout(function () {
            msg.style.display = 'none';
        }, 3000);
    });
}

addCopyHandler('copyBtn1', 'copyMsg1');
addCopyHandler('copyBtn2', 'copyMsg2');
addCopyHandler('copyBtn3', 'copyMsg3');
