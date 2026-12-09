
    document.querySelectorAll('.button').forEach((button) => {
        button.addEventListener('click', function(e){
            const colr = e.target.id;
            document.body.style.backgroundColor = colr;
        });
    });

