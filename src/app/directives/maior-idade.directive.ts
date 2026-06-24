import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[MaiorIdadeValidator]',
  providers: [{
    provide: NG_VALIDATORS, //esse NG_VALIDATORS é o token que que permique que adicione novas diretivas validadores a uma coleção de diretivas validadoras
    useExisting: MaiorIdadeDirective, // essa é a classe que esta por tras da validação
    multi: true,
  }]// um arraay de objeto
})
export class MaiorIdadeDirective implements Validator { //impplementar a interface validadora 

  constructor() { }
  
  validate(control: AbstractControl): ValidationErrors | null {
    const dataNascimento = control.value;
    const anoNascimento = new Date(dataNascimento).getFullYear();
    const anoNascMais18 = anoNascimento + 18;
    const anoAtual = new Date().getFullYear();

    const ehMaior = anoNascMais18 <= anoAtual;

    return ehMaior ? null : {'MaiorIdadeValidator': true};
  }
  
}

/*
As diretivas no Angular são classes que adicionam ou modificam um comportamento existente no DOM. Elas funcionam como funções que são chamadas quando o compilador as encontra.

Existem 3 tipos de diretivas:

Diretivas de atributos;
Diretivas Estruturais;
Componentes.
As Diretivas de atributo alteram a aparência e o comportamento dos elementos DOM e componentes, alterando estilos, tornando-os visíveis ou não por meio de uma condição. Alguns exemplos de diretivas são NgClass, NgStyle e NgModel.

As Diretivas estruturais alteram a estrutura do DOM. O nome das diretivas sempre vem com o prefixo asterisco *. Elas adicionam ou removem elementos DOM, diferente das diretivas de atributos, que alteram a aparência e o comportamento. As diretivas estruturais mais comuns são NgIf, NgFor e NgSwitch.

Componente é uma diretiva com um modelo. Como assim? As diretivas basicamente manipulam o DOM, seja alterando a aparência ou adicionando e removendo elementos do DOM, e o que é feito com um componente é mostrar algo no DOM, portanto, o componente é uma diretiva com um template.
*/