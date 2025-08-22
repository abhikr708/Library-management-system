document.addEventListener('DOMContentLoaded', function() {
    // Get all the tabs
    const tabs = document.querySelectorAll(".tab");
    // Get the forms
    const userLoginForm = document.querySelector("#form-login");
    const userSignUpForm = document.querySelector("#form-signup");
    const adminLoginForm = document.querySelector("#form-admin");
    const switchToSignupLink = document.querySelector("#switch-to-signup");
    var currentTab;

    // Functionality for tab switching
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            tabs.forEach(t => t.classList.remove('active'));
            currentTab = e.target;
            currentTab.classList.add("active");

            console.log(currentTab.id);

            if (currentTab.id === 'tab-login') {
                userSignUpForm.classList.remove("active");
                adminLoginForm.classList.remove("active");
                userLoginForm.classList.add("active");
            } else if (currentTab.id === 'tab-signup') {
                adminLoginForm.classList.remove("active");
                userLoginForm.classList.remove("active");
                userSignUpForm.classList.add("active");
            } else {
                userSignUpForm.classList.remove("active");
                userLoginForm.classList.remove("active");
                adminLoginForm.classList.add("active");
            }
        });
    });

    // Switch to signup form using Signup Link
    const signUpTab = document.querySelector("#tab-signup");
    const logInTab = document.querySelector("#tab-login");

    switchToSignupLink.addEventListener('click', (e)=>{
        userLoginForm.classList.remove("active");
        currentTab.classList.remove("active");
        document.querySelector("#tab-signup").classList.add("active");
        userSignUpForm.classList.add("active");
    });

    // Switch to login form using Login linl
    const switchToLogin = document.querySelector('#switch-to-login');
    switchToLogin.addEventListener('click', (e)=>{
        // console.log(currentTab);
        signUpTab.classList.remove("active");
        logInTab.classList.add("active");
        userSignUpForm.classList.remove("active");
        userLoginForm.classList.add("active");
    })
});
