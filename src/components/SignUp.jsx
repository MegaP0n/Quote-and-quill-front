import "./Styles.css"

function SignUp() {
    return (
    <div class="main__container">
        <h1 class="container__title">Создать аккаунт</h1>

        <form class="container__form">
            <input class="form__input" placeholder="Nickname"/>
            <input class="form__input" placeholder="Login"/>
            <input class="form__input" placeholder="Password"/>
            <div class="input__bottom">
                <input class="form__input" placeholder="Repeat password"/>
                <button class="form__button">→</button> 
            </div>
        </form> 
        <a class="login_to_signup" href="Login" title="Войти">Есть аккаунт?</a>
    </div>
    )
}

export default SignUp;