const username = document.createElement(`input`);
username.classList = `username`;
username.type = `input`;
username.placeholder = `Enter GitHub Username`;
document.body.appendChild(username);

const repository = document.createElement(`input`);
repository.classList = `repository`;
repository.type = `input`;
repository.placeholder = `Enter It's Repository`;
document.body.appendChild(repository);

const btn = document.createElement(`button`);
function generate(){
    if (!username.value){
        alert(`Username required`);
    }
    else if (!repository.value){
        alert(`Repository required`);
    } else{
        window.open(
        `https://${username.value}.github.io/${repository.value}/`
        , `_self`);
    }
}
btn.classList = `btn`;
btn.textContent = `Generate!`;
btn.onclick = generate;
document.body.appendChild(btn);