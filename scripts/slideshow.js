// Slideshow: Home page header pictures take turns (same idea as the class example).
// Instead of display none/block, each slide fades with an opacity transition in slide.css.

let index = 0;
startHeaderShow();

function startHeaderShow()
{
    const slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++)
    {
        slides[i].classList.remove("active");
    }

    // Move to next slide
    index++;
    if (index > slides.length)
    {
        index = 1;
    }

    // Show current slide (it fades in)
    slides[index - 1].classList.add("active");

    // Change image every 5 seconds
    setTimeout(startHeaderShow, 5000);
}
