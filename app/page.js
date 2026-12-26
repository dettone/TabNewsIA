import Confetti from './Confetti'

// Página estática, regenerada em segundo plano no máximo uma vez por minuto
export const revalidate = 60

async function getTotalContents() {
  try {
    const response = await fetch(
      'https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1',
    )
    if (!response.ok) return null
    const total = Number(response.headers.get('x-pagination-total-rows'))
    return Number.isFinite(total) ? total : null
  } catch {
    return null
  }
}

export default async function Page() {
  const total = await getTotalContents()

  return (
    <main>
      <Confetti />
      <h1>Estamos neste exato momento reconstruindo o Tabnews</h1>
      <p className="total">
        {total === null
          ? 'Não foi possível carregar o total de conteúdos publicados no TabNews.'
          : `${total.toLocaleString('pt-BR')} conteúdos publicados no TabNews`}
      </p>
      <a href="https://www.tabnews.com.br">Acesse o TabNews oficial</a>
    </main>
  )
}
