import  Header  from '../componentes/Header';

function MainPage() {

  const PageTitle = 'Pagina Inicial'

  return (
    <>
      <Header PageTitle={PageTitle}/>
      <div>
        <p>Bem-vindo!</p>
      </div>
    </>
  );
}

export default MainPage;
