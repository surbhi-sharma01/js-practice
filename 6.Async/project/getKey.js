window.addEventListener('keydown', (e) => {

    document.querySelector('.result').innerHTML = `
    
    <table style="margin : 0 auto;" border="1">
        <tr>
            <th>KEY</th>
            <th>Keycode</th>
            <th>Code</th>
        </tr>

        <tr>
            <td>${e.key}</td>
            <td>${e.keyCode}</td>
            <td>${e.code}</td>
        </tr>
    </table>
    
    `

});