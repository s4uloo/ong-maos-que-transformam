// Menu mobile
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const opened = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', opened);
        menuToggle.textContent = opened ? '✕' : '☰';
    });
}

// Máscaras
function onlyNumbers(value) {
    return value.replace(/\D/g, '');
}

function maskCPF(value) {
    value = onlyNumbers(value).slice(0, 11);
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d)/, '$1.$2');
    value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    return value;
}

function maskPhone(value) {
    value = onlyNumbers(value).slice(0, 11);
    if (value.length <= 10) {
        return value.replace(/(\d{2})(\d)/, '($1) $2')
                    .replace(/(\d{4})(\d)/, '$1-$2');
    }
    return value.replace(/(\d{2})(\d)/, '($1) $2')
                .replace(/(\d{5})(\d)/, '$1-$2');
}

function maskCEP(value) {
    value = onlyNumbers(value).slice(0, 8);
    return value.replace(/(\d{5})(\d)/, '$1-$2');
}

const cpf = document.querySelector('#cpf');
const telefone = document.querySelector('#telefone');
const cep = document.querySelector('#cep');

if (cpf) cpf.addEventListener('input', e => e.target.value = maskCPF(e.target.value));
if (telefone) telefone.addEventListener('input', e => e.target.value = maskPhone(e.target.value));
if (cep) cep.addEventListener('input', e => e.target.value = maskCEP(e.target.value));

// Validação de CPF
function validateCPF(value) {
    const numbers = onlyNumbers(value);
    if (numbers.length !== 11 || /^([0-9])\1+$/.test(numbers)) return false;

    let sum = 0;
    for (let i = 0; i < 9; i++) sum += Number(numbers[i]) * (10 - i);
    let digit = 11 - (sum % 11);
    if (digit >= 10) digit = 0;
    if (digit !== Number(numbers[9])) return false;

    sum = 0;
    for (let i = 0; i < 10; i++) sum += Number(numbers[i]) * (11 - i);
    digit = 11 - (sum % 11);
    if (digit >= 10) digit = 0;

    return digit === Number(numbers[10]);
}

function setError(input, message) {
    input.classList.add('invalid');
    input.classList.remove('valid');
    const error = input.parentElement.querySelector('.error-message');
    if (error) error.textContent = message;
}

function setValid(input) {
    input.classList.remove('invalid');
    input.classList.add('valid');
    const error = input.parentElement.querySelector('.error-message');
    if (error) error.textContent = '';
}

const form = document.querySelector('#cadastroForm');

if (form) {
    const mensagem = document.querySelector('#mensagem');
    const counter = document.querySelector('.char-counter');
    const success = document.querySelector('#successMessage');

    mensagem.addEventListener('input', () => {
        counter.textContent = `${mensagem.value.length}/500`;
    });

    form.addEventListener('submit', event => {
        event.preventDefault();

        let valid = true;

        const nome = document.querySelector('#nome');
        const email = document.querySelector('#email');
        const estado = document.querySelector('#estado');
        const cidade = document.querySelector('#cidade');
        const interesse = document.querySelector('#interesse');
        const termos = document.querySelector('#termos');
        const termsError = document.querySelector('.terms-error');

        if (nome.value.trim().length < 3) {
            setError(nome, 'Digite seu nome completo.');
            valid = false;
        } else setValid(nome);

        if (!email.validity.valid) {
            setError(email, 'Digite um e-mail válido.');
            valid = false;
        } else setValid(email);

        if (!validateCPF(cpf.value)) {
            setError(cpf, 'Digite um CPF válido.');
            valid = false;
        } else setValid(cpf);

        const phoneNumbers = onlyNumbers(telefone.value);
        if (phoneNumbers.length < 10 || phoneNumbers.length > 11) {
            setError(telefone, 'Digite um telefone válido.');
            valid = false;
        } else setValid(telefone);

        if (onlyNumbers(cep.value).length !== 8) {
            setError(cep, 'Digite um CEP com 8 números.');
            valid = false;
        } else setValid(cep);

        if (cidade.value.trim().length < 2) {
            setError(cidade, 'Informe sua cidade.');
            valid = false;
        } else setValid(cidade);

        if (!estado.value) {
            setError(estado, 'Selecione seu estado.');
            valid = false;
        } else setValid(estado);

        if (!interesse.value) {
            setError(interesse, 'Selecione como deseja ajudar.');
            valid = false;
        } else setValid(interesse);

        if (!termos.checked) {
            termsError.textContent = 'É necessário aceitar os termos para continuar.';
            valid = false;
        } else termsError.textContent = '';

        if (valid) {
            success.classList.add('show');
            form.reset();
            [cpf, telefone, cep, nome, email, cidade, estado, interesse].forEach(input => {
                if (input) input.classList.remove('valid');
            });
            counter.textContent = '0/500';
            success.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            success.classList.remove('show');
            const firstInvalid = form.querySelector('.invalid, select:invalid, input:invalid');
            if (firstInvalid) firstInvalid.focus();
        }
    });
}
