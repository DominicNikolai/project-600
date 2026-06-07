window.addEventListener('DOMContentLoaded', () => {
  const rockerSwitch = new RockerSwitch('#temperature-scale');
});

class RockerSwitch {
  constructor(buttonEl) {
    this._temperatureScale = 'f';
    this.button = document.querySelector(buttonEl);
    this.button?.addEventListener(
      'click',
      this.temperatureScaleToggle.bind(this)
    );
  }
  get temperatureScale() {
    return this._temperatureScale;
  }
  
  set temperatureScale(value) {
    this._temperatureScale = value;
    this.button?.setAttribute('aria-labelledby', this._temperatureScale);
  }

  temperatureScaleToggle() {
    this.temperatureScale = this.temperatureScale === 'c' ? 'f' : 'c';
  }
}
