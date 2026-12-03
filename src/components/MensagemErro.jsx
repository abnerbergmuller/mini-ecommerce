// o botão só aparece quando a página passa a função onTentarNovamente
function MensagemErro({ mensagem, onTentarNovamente }) {
  return (
    <div
      role="alert"
      className="my-4 rounded border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-900/30 p-4 text-red-800 dark:text-red-300"
    >
      <p>{mensagem}</p>
      {onTentarNovamente && (
        <button
          type="button"
          onClick={onTentarNovamente}
          className="mt-3 rounded bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-800"
        >
          Tentar novamente
        </button>
      )}
    </div>
  )
}

export default MensagemErro
