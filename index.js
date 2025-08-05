function getAllCookie() {
    const cookie = document.cookie;
    const splitedCookie = cookie.split('; ')

    const mappedCookie = splitedCookie.map((cookiePair) => {
        const splitedCookiePair = cookiePair.split("=");
        return splitedCookiePair
    })

    return mappedCookie
}
function getCookieByName(name) {
    const foundedCookie = getAllCookie().find((cookiePair) => {
        const key = cookiePair[0];
        if (key == name) {
            return true
        }
    })
    if (foundedCookie) {
        return foundedCookie[1]
    }
}

function setCookie(name, value) {
    document.cookie = encodeURIComponent(name) + '=' + encodeURIComponent(value);

}

class Slider {
    constructor(config) {
        this.slider = document.querySelector(config.selector)

        this.buttonsContainer = this.slider.querySelector(config.selector + " .buttons-container");
        this.gallery = this.slider.querySelector(config.selector + " .gallery")

        this.state = {
            currentSlide: 0,
            childrenAmount: this.gallery.children.length,
            slideWidth: this.slider.offsetWidth,
        }

        this.init(this.slider, this.gallery, this.state)

    }


    init(slider, gallery, state) {
        this.buttonsContainer.addEventListener("click", (e) => this.showOther(e))
        this.loadState()
        this.resize()
        window.addEventListener("resize", function () {
            state.slideWidth = parseFloat(window.getComputedStyle(slider).width);
            gallery.style.transform = `translateX(${-state.slideWidth * state.currentSlide}px)`
        })
        window.addEventListener("load", () => {
            this.resize();
        });
        console.log(this)
    }

    resize() {
        Array.from(this.gallery.children).forEach(galleryItem => {
            galleryItem.style.width = this.state.slideWidth + "px"
        })
        this.gallery.style.width = this.state.slideWidth * this.state.childrenAmount + "px"
        this.gallery.style.transform = `translateX(${-this.state.slideWidth * this.state.currentSlide}px)`
    }

    showOther(e) {
        this.resize();
        if (e.target.classList.contains("button-next")) {
            this.state.currentSlide++
            if (this.state.currentSlide >= this.state.childrenAmount) {
                this.state.currentSlide = 0

            }
        }
        if (e.target.classList.contains("button-previous")) {
            this.state.currentSlide--
            if (this.state.currentSlide < 0) {
                this.state.currentSlide = this.state.childrenAmount - 1
            }
        }

        this.gallery.style.transform = `translateX(${-this.state.slideWidth * this.state.currentSlide}px)`

        this.saveState()
    }


    loadState() {
        const cookieKey = `sliderState_${this.slider.id}`;
        const stateFromCookie = getCookieByName(cookieKey);
        if (!stateFromCookie) return;

        const decodedState = decodeURIComponent(stateFromCookie);
        try {
            const parsedState = JSON.parse(decodedState);
            this.state.currentSlide = parsedState.currentSlide;
            this.state.childrenAmount = parsedState.childrenAmount;
            this.state.slideWidth = parsedState.slideWidth;
        } catch (e) {
            console.error("Ошибка парсинга состояния:", e);
        }
    }


    saveState() {
        const state = {
            currentSlide: this.state.currentSlide,
            childrenAmount: this.state.childrenAmount,
            slideWidth: this.state.slideWidth,
        }
        const stateJSON = JSON.stringify(state);
        const cookieKey = `sliderState_${this.slider.id}`;
        setCookie(cookieKey, stateJSON);
    }
}

const configFirstSlider = {
    selector: "#firstSlider"
}
const firstSlider = new Slider(configFirstSlider);

const configSecondSlider = {
    selector: "#secondSlider"
}

const secondSlider = new Slider(configSecondSlider);
