import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-mensagem',
  templateUrl: './mensagem.component.html',
  styleUrls: ['./mensagem.component.css']
})
export class MensagemComponent implements OnInit {

  @Input() mensagem = ''; // o @input chama a classe app component no componente de cadastro e quero passsar a mensagem pra dentro do componente
  constructor() { }

  ngOnInit(): void {
  }

}
