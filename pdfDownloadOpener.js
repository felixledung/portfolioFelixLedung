const btn = document.querySelector(".btn");

btn.addEventListener("click", function(){
    const url = 'documents/Felix Ledung - NTI CV.pdf';

    window.open(url, '_blank');

    const a = document.createElement('a');
    a.href = url;
    a.download = 'Felix Ledung - NTI CV.pdf';
    document.body.appendChild(e);
    a.click();
    document.body.removeChild(a);
});

// identify file size prefix

let prefix;

const bytes = 1099511627776;

if(bytes > 1){
    prefix = 'B';
}else if(bytes > 1024){
    prefix = 'KB';
}else if(bytes > 1047576){
    prefix = 'MB';
}else if(bytes > 1073741824){
    prefix = 'GB';
}else if(bytes > 1099511627776){
    prefix = 'TB';
}else if(bytes > 1125899906842624){
    prefix = 'PB';
}

console.log(prefix);