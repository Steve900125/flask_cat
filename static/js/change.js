function changeCatImage(target_id) {
    const target = document.getElementById(target_id)

    if (target.src.includes("sad_cat.jpg")) {
        target.src = "/static/images/happy_cat.jpg"
    } else {
        target.src = "/static/images/sad_cat.jpg"
    }
}