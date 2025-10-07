'use strict';
 
class HelloWorld extends React.Component { // aqui ele estende a classe React.Component
  constructor(props) { // Em seguida, escrevemos o construtor:
    super(props); // método super() para importar propriedades da classe base (que é React.Component).
    this.state = { personName:'Murray' }; // por fim, criamos um objeto chamado state e atribuímos a ele uma propriedade chamada personName.
  }
 
  render() { // Criamos uma nova função HelloWorldchamada render():
    return React.createElement('h1', null, 'Hello, ' + this.state.personName);
  }

    /* 
    A função render produz a saída de cada componente React. Essa saída é gerada usando o método React.createElement , que recebe três parâmetros:

    - O elemento HTML a ser criado
    - Propriedades opcionais do elemento React
    - O conteúdo que deve ser colocado no elemento criado

    Por fim, usamos o rendermétodo ReactDOM para renderizar o valor de retorno da HelloWorldclasse dentro do documento HTML.



    NOTA:  Observe que estamos usando duas funções diferentes chamadas render() . 
    A primeira, React.render() , cria a saída de um componente. A segunda, ReactDOM.render() , 
    faz com que essa saída seja exibida na janela do navegador.
    
    */
}
const domContainer = document.querySelector('#app');
ReactDOM.render(React.createElement(HelloWorld), domContainer);