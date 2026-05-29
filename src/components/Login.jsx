import "./Styles.css"

function Login()
{
    return (
        <div class="main__container">
        <h1 class="container__title">Войти</h1>
        <form class="container__form">
            <input class="form__input" type="email" placeholder="Username"/>
            <br/>
            <div class="input__bottom">
                <input class="form__input" type="password" placeholder="Password"/>
                <button class="form__button">→</button>
            </div>
        </form>
        <a class="login_to_signup" href="SignUp" title="Зарегистрироваться">Новенький?</a>
    </div>
    )
}

export default Login;