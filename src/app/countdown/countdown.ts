import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, output, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-countdown',
  imports: [],
  templateUrl: './countdown.html',
  styleUrl: './countdown.scss',
})
export class Countdown implements OnInit, OnDestroy, OnChanges{
  

  
  @Input() init:number = 0;

  @Output() onDecrease = new EventEmitter<number>();
  @Output() onComplete = new EventEmitter<void>();

  public counter:number =0;
  private countdownTimerRef: any = null;

  ngOnInit(): void {
    this.startCountdown();
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log("Valor de init cambió a:", changes['init'].currentValue);
    this.startCountdown();
  }

    ngOnDestroy(): void {
    this.clearTimeoutRef();
  }


  startCountdown(){
    if(this.init && this.init > 0){
      this.clearTimeoutRef();
      this.counter = this.init;
      this.doCountdown();
    }
  }

  doCountdown(){
    this.countdownTimerRef = setTimeout(() => {
      this.counter = this.counter -1;
      this.processCountdown();
    }, 1000);
  }

  //creación de la función limpiar
  private clearTimeoutRef() {
  if (this.countdownTimerRef) {
    clearTimeout(this.countdownTimerRef);
    this.countdownTimerRef = null;
    }
  }

  processCountdown() {
    //emitir un evento de conteo 
    this.onDecrease.emit(this.counter);
    console.log("la cuenta va en: ", this.counter);

    if(this.counter == 0){
      //emito evento counteo finalizado 
      this.onComplete.emit();
      console.log("--Fin del conteo--");
    }else{
      this.doCountdown();
    }

  }

}
