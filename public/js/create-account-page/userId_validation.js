async function fetchUserId() {

    try {

        const response = await fetch ('/create-account/api/fetchUserId');

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        } else {
            const userId = await response.json();
            return userId;
        }

    } catch (err) {
        console.log("Error while fetching data: ", err);
        return [];
    }

}

async function checkUserIdAvability_AndValidType() {
    
    const userIdInputBox = document.getElementById("userId");
    const userIdStatus = document.getElementById("userIdStatus");
    // const userId = await fetchUserId(); 
    const userId = [{userId: 'palashhazraofficial'}, {userId: 'joyhazra'}];

    const letters = [
        'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
        '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', 
        'Tab', 'Delete', 'Shift', 'CapsLock', 'Control', 'Option', 'Escape', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'ArrowDown', 'NumLock', 'Backspace', 'Insert', 'Meta', 'Apple', 'Mac', 
        'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11',
        '_', "-", "."
    ]

    userIdInputBox.addEventListener("input", (event) => {

        const currentValue = event.target.value;

        if (currentValue.length > 0) {

            for (let i = 0; i < currentValue.length; i++) {

                const value = currentValue[i];
                const isLetterInclude = letters.includes(value);

                if (!isLetterInclude) {

                    userIdStatus.innerHTML = '<div style="color: red; height: 100%; width: 100%;">Special characters (@, #, $, % etc), capital letter (A, B, C, D etc) and white spacing is not allowed!</div>';
                    return;

                } else if (isLetterInclude) {

                    const isTaken = userId.some((user) => currentValue.toLowerCase() === user.userId);

                    if (isTaken) {
                        userIdStatus.innerHTML = `<div style="color: red; height: 100%; width: 100%;">${currentValue} is already taken</div>`;
                    } else {
                        userIdStatus.innerHTML = `<div style="color: green; height: 100%; width: 100%;">${currentValue} is available</div>`;
                    }

                }
            
            }

        } else {
            userIdStatus.innerHTML = '';
        }

    })

}

checkUserIdAvability_AndValidType()