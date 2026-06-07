const form = document.getElementById("form");

const inputs = document.querySelectorAll("#form input");

const expressions = {
    name: /^[a-zA-ZÀ-ÿ\s]{1,40}$/,
    email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
    password: /^.{4,14}$/,
};

const fields = {
    name: false,
    surname: false,
    email:false,
    password:false
}

const validateForm = (e) => {
    switch (e.target.name) {
        case "name":
            validateField(expressions.name, e.target, "name");
            break;
        case "surname":
            validateField(expressions.name, e.target, "surname");
            break;
        case "email":
            validateField(expressions.email, e.target, "email");
            break;
        case "password":
            validateField(expressions.password, e.target, "password");
            break;
    }
};

const validateField = (expression, input, field) => {
    if (expression.test(input.value)) {
        document
            .getElementById(`${field}__group`)
            .classList.remove("form__group-incorrect");
        document
            .getElementById(`${field}__group`)
            .classList.add("form__group-correct");

        document
            .querySelector(`#${field}__group i`)
            .classList.remove("bi-exclamation-circle-fill");

        document
            .querySelector(`#${field}__group .form__input-error`)
            .classList.remove("form__input-error-active");
        fields[field] = true
    } else {
        document
            .getElementById(`${field}__group`)
            .classList.add("form__group-incorrect");
        document
            .getElementById(`${field}__group`)
            .classList.remove("form__group-correct");

        document
            .querySelector(`#${field}__group i`)
            .classList.add("bi-exclamation-circle-fill");

        document
            .querySelector(`#${field}__group .form__input-error`)
            .classList.add("form__input-error-active");
        fields[field] = false        
    }
};

inputs.forEach((input) => {
    input.addEventListener("blur", validateForm);
    input.addEventListener('keyup',validateForm)
});

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if(fields.name && fields.surname && fields.email && fields.password){
        form.reset()
    }

});
