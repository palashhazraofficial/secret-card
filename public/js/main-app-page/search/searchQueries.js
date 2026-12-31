const searchbox = document.getElementById('searchbox');
const userIdBox = document.getElementById('userIdBox');
const ProfileContainer = document.querySelector('.ProfileContainer');
let debounceTimer;

async function myRequests(userId) {
    
    const url = (`/search/api/myRequests/${encodeURIComponent(userId.trim())}`);
    try {

        const response = await fetch(url);
        const myRequestsData = await response.json();
        return myRequestsData;

    } catch (err) {
        console.log("Error Occurred: ", err);
    }
}

searchbox.addEventListener("input", async (event) => {

    const userId = userIdBox.innerHTML;
    const myRequestsData = await myRequests(userId);

    clearTimeout(debounceTimer);

    debounceTimer = setTimeout(async () => {

        const inputValue = event.target.value;

        if (!inputValue) {
            ProfileContainer.innerHTML = `
                <div style="height: 100%; width: 100%; display: flex; justify-content: center; align-items: center; flex-direction: column;">
                    <div style="color: white; font-size: 50px; font-weight: 300px; margin: 10px; padding: 10px;"><i class="fa-solid fa-magnifying-glass"></i></div>
                    <div style="color: white; font-size: 25px; font-weight: 300;">Nothing to see!</div>
                    <div style="color: white; font-size: 16px; font-weight: 300;">Search to find friends</div>
                </div>
            `;
            return;
        }

        const url = (`/search/api/searchqueries/${encodeURIComponent(userId.trim())}/${encodeURIComponent(inputValue.trim())}`);

        try {
            const response = await fetch(url);
            const searchedUserProfiles = await response.json();

            if (searchedUserProfiles.length == 0) {
                ProfileContainer.innerHTML = `
                    <div style="height: 100%; width: 100%; display: flex; justify-content: center; align-items: center; flex-direction: column;">
                        <div style="color: white; font-size: 50px; font-weight: 300px; margin: 10px; padding: 10px;"><i class="fa-solid fa-user-slash"></i></div>
                        <div style="color: white; font-size: 25px; font-weight: 300;">No user found!</div>
                        <div style="color: white; font-size: 16px; font-weight: 300;">There was no one with this name</div>
                    </div>
                `;
                return;
            } 

            ProfileContainer.innerHTML = "";                   
            searchedUserProfiles.forEach((user) => {

                const isRequesting = myRequestsData.some((requests) => requests.senderUserId === userId && requests.receiverUserId === user.userId && requests.requestStatus === "Requested");
                const isRequested = myRequestsData.some((requests) =>  requests.senderUserId === user.userId && requests.receiverUserId === userId && requests.requestStatus === "Requested");
                const isAContact = myRequestsData.some((requests) => {

                    if (requests.member1UserId === user.userId && requests.member2UserId === userId) {
                        console.log("Case One");
                        return requests.member1UserId === user.userId && requests.member2UserId === userId
                    }

                    if (requests.member1UserId === userId && requests.member2UserId === user.userId) {
                        console.log("Case Two")
                        return requests.member1UserId === userId && requests.member2UserId === user.userId
                    } 

                })

                console.log("isAContact: ", isAContact);

                if (isRequesting) {

                    ProfileContainer.innerHTML += `
                        <div class="Profiles">
                            <div class="ProfilePictureContainer">
                                <img src="${user.PP_SecureURL}" alt="profilePicture" class="ProfilePicture">
                            </div>

                            <div class="ProfileData">
                                <div class="ProfileName">${user.userName}</div>
                                <div class="ProfileId">${user.userId}</div>
                                <button class="requestToContactBtn" style="color: black; background-color: grey">Requested</button>
                            </div>
                        </div>
                    `

                }  else if (isRequested) {

                    ProfileContainer.innerHTML += `
                        <div class="Profiles">
                            <div class="ProfilePictureContainer">
                                <img src="${user.PP_SecureURL}" alt="profilePicture" class="ProfilePicture">
                            </div>

                            <div class="ProfileData">
                                <div class="ProfileName">${user.userName}</div>
                                <div class="ProfileId">${user.userId}</div>
                                <div style="color: #093D90; text-align: center; font-size: 12px;">Already send you a request — Check notifications!</div>
                            </div>
                        </div>
                    `
                } else if (isAContact) {

                    ProfileContainer.innerHTML += `
                        <div class="Profiles">
                            <div class="ProfilePictureContainer">
                                <img src="${user.PP_SecureURL}" alt="profilePicture" class="ProfilePicture">
                            </div>

                            <div class="ProfileData">
                                <div class="ProfileName">${user.userName}</div>
                                <div class="ProfileId">${user.userId}</div>
                                <div style="color: #093D90; text-align: center; font-size: 12px;">Already a contact</div>
                            </div>
                        </div>
                    `

                } else {

                    ProfileContainer.innerHTML += `
                        <div class="Profiles">
                            <div class="ProfilePictureContainer">
                                <img src="${user.PP_SecureURL}" alt="profilePicture" class="ProfilePicture">
                            </div>

                            <div class="ProfileData">
                                <div class="ProfileName">${user.userName}</div>
                                <div class="ProfileId">${user.userId}</div>
                                <button class="requestToContactBtn">Send Contact Request</button>
                            </div>
                        </div>
                    `

                }

            })
            
        } catch (error) {
            console.error("Error:", error);
        }

    }, 369);

});

ProfileContainer.addEventListener("click", async (event) => {

    const requestToContactBtn = event.target.closest('.requestToContactBtn');
    if (!requestToContactBtn) return;

    const ProfileData = requestToContactBtn.closest('.ProfileData');
    const ProfileId = ProfileData.querySelector('.ProfileId').innerHTML.trim();

    const userId = userIdBox.innerHTML;

    if (requestToContactBtn.innerHTML === "Send Contact Request") {

        requestToContactBtn.innerHTML = "Requested";
        requestToContactBtn.style.color = "black"; 
        requestToContactBtn.style.backgroundColor = "grey";
        const url = (`/search/api/requestToContact/${encodeURIComponent(userId.trim())}/${encodeURIComponent(ProfileId.trim())}/requested`);

        try {
            await fetch(url);
        } catch(err) {
            console.log("Error: ", err);
        }

    } else if (requestToContactBtn.innerHTML === "Requested") {

        requestToContactBtn.innerHTML = "Send Contact Request";
        requestToContactBtn.style.color = "white"; 
        requestToContactBtn.style.backgroundColor = "#093D90";
        const url = (`/search/api/requestToContact/${encodeURIComponent(userId.trim())}/${encodeURIComponent(ProfileId.trim())}/cancleRequest`);

        try {
            await fetch(url);
        } catch(err) {
            console.log("Error: ", err);
        }

    }

    


})