const NotificationContainer = document.querySelector('.NotificationContainer'); 
const AcceptAndRejectBtnContainer = document.querySelector('.AcceptAndRejectBtnContainer');
const userIdBox = document.getElementById('userIdBox');

NotificationContainer.addEventListener("click", async (event) => {

    const AcceptBtn = event.target.closest('.AcceptBtn');
    const RejectBtn = event.target.closest('.RejectBtn');
    const ConfermationBtn = event.target.closest('.ConfermationBtn');

    if (!AcceptBtn && !RejectBtn && !ConfermationBtn) return;

    const clickedBtn = AcceptBtn || RejectBtn || ConfermationBtn;

    const profileData = clickedBtn.closest('.ProfileData');
    const ProfileId = profileData.querySelector('.ProfileId').textContent.trim();
    const userId = userIdBox.innerHTML.trim();

    if (clickedBtn == AcceptBtn) {

        AcceptAndRejectBtnContainer.innerHTML = "Request Accepted!";
        AcceptAndRejectBtnContainer.style.color = "#093D90";

        const url = (`/notifications/api/requestToContact/${encodeURIComponent(userId.trim())}/${encodeURIComponent(ProfileId.trim())}/accepted`);

        try {
            await fetch(url);
        } catch(err) {
            console.log("Error: ", err);
        }

    } else if (clickedBtn == RejectBtn) {

        AcceptAndRejectBtnContainer.innerHTML = "Request Rejected!"
        AcceptAndRejectBtnContainer.style.color = "red";

        const url = (`/notifications/api/requestToContact/${encodeURIComponent(userId.trim())}/${encodeURIComponent(ProfileId.trim())}/rejected`);

        try {
            await fetch(url);
        } catch(err) {
            console.log("Error: ", err);
        }

    } else if (clickedBtn == ConfermationBtn) {

        AcceptAndRejectBtnContainer.innerHTML = "Your request is accepted!";

        const url = (`/notifications/api/requestToContact/${encodeURIComponent(userId.trim())}/${encodeURIComponent(ProfileId.trim())}/confermContact`);

        try {
            await fetch(url);
        } catch(err) {
            console.log("Error: ", err);
        }

    }

});