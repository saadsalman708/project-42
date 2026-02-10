window.onload = function () {
    var btns = document.querySelectorAll('.memeBtn');

    for (var i = 0; i < btns.length; i++) {

        btns[i].addEventListener('click', function () {
            submitBtnClicked();
        });
    }
    var anchor = document.querySelectorAll('a');

    for (var i = 0; i < anchor.length; i++) {

        anchor[i].addEventListener('click', function () {
            submitBtnClicked();
        });
    }
};



function submitBtnClicked() {
    Swal.fire({
        // imageUrl: 'https://i.imgflip.com/5ogsij.jpg',
        imageUrl: 'https://i.imgflip.com/787f7h.jpg',

        customClass: {
            image: 'swal-responsive-img'
        },

        showConfirmButton: true,
        allowOutsideClick: true,

        didOpen: () => {
            Swal.getPopup().addEventListener('click', () => {
                Swal.close();
            });
        }
    });
}