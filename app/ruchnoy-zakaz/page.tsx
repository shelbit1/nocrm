export default function RuchnoyZakaz() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Боковая панель */}
      <aside className="w-64 bg-[#2c3e50] text-white flex flex-col">
        {/* Логотип */}
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded flex items-center justify-center">
              <span className="text-[#2c3e50] font-bold text-xl">LM</span>
            </div>
          </div>
        </div>

        {/* Навигация */}
        <nav className="flex-1 py-4">
          <a href="#" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-700 transition-colors">
            <span className="text-lg">📊</span>
            <span>Оцифровка</span>
            <span className="ml-auto text-xs bg-green-500 px-2 py-1 rounded">new</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-700 transition-colors">
            <span className="text-lg">📋</span>
            <span>Карточки товаров</span>
            <span className="ml-auto text-xs bg-green-500 px-2 py-1 rounded">new</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-700 transition-colors">
            <span className="text-lg">📦</span>
            <span>История заказов</span>
          </a>
          <a href="/ruchnoy-zakaz" className="flex items-center gap-3 px-6 py-3 bg-gray-700 border-l-4 border-yellow-400">
            <span className="text-lg">✍️</span>
            <span>Ручной заказ</span>
          </a>
          <a href="/" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-700 transition-colors">
            <span className="text-lg">📄</span>
            <span>Новая накладная</span>
          </a>
          <div className="ml-6 mt-2">
            <a href="#" className="flex items-center gap-3 px-6 py-2 text-sm hover:bg-gray-700 transition-colors">
              Одежда
            </a>
            <a href="#" className="flex items-center gap-3 px-6 py-2 text-sm hover:bg-gray-700 transition-colors">
              Обувь
            </a>
            <a href="#" className="flex items-center gap-3 px-6 py-2 text-sm hover:bg-gray-700 transition-colors">
              Белье
            </a>
            <a href="#" className="flex items-center gap-3 px-6 py-2 text-sm hover:bg-gray-700 transition-colors">
              Духи
            </a>
          </div>
          <a href="#" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-700 transition-colors">
            <span className="text-lg">🎓</span>
            <span>Задать вопрос по ЧЗ</span>
          </a>
          <a href="#" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-700 transition-colors">
            <span className="text-lg">💬</span>
            <span>Чат поддержки</span>
          </a>
          <div className="px-6 py-2 text-sm text-gray-400">
            Часы работы: 10:00 – 21:00 МСК
          </div>
        </nav>

        {/* Баннер */}
        <div className="m-4 p-4 bg-[#1a2332] rounded-lg">
          <h3 className="font-bold text-sm mb-2">БЕЛЫЙ ИМПОРТ ДЛЯ СЕЛЛЕРОВ</h3>
          <p className="text-xs text-gray-400 mb-3">ДОКУМЕНТЫ, ТАМОЖНЯ, ЛОГИСТИКА ВВОД В ОБОРОТ</p>
          <div className="w-full h-20 bg-gray-700 rounded"></div>
        </div>
      </aside>

      {/* Основной контент */}
      <main className="flex-1 overflow-auto">
        {/* Шапка */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
          <div></div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 bg-yellow-300 px-4 py-2 rounded-full">
              <span className="text-2xl">▶️</span>
              <div>
                <div className="text-sm font-medium">Видеообучение</div>
                <div className="text-xs bg-green-500 text-white px-2 rounded">demo</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Баланс:</div>
              <div className="font-semibold">15885 руб.</div>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded">
              <span className="text-xl">🔔</span>
            </button>
            <button className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded">
              <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
              <span className="font-medium">SuperMarkineris</span>
              <span className="text-gray-400">▼</span>
            </button>
          </div>
        </header>

        {/* Контент страницы */}
        <div className="p-8">
          <h1 className="text-3xl font-semibold text-gray-800 mb-8">
            Ручной заказ
          </h1>

          {/* Информационное сообщение */}
          <div className="max-w-2xl mb-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-blue-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-700">
                  Мы рекомендуем делать заказ через раздел &quot;Сделать заказ&quot;, данный раздел используется в качестве исключения для совершения заказов.
                </p>
              </div>
            </div>
          </div>

          {/* Форма */}
          <div className="max-w-2xl bg-white rounded-lg shadow-md p-8">
            <form className="space-y-6">
              {/* Прикрепить файл */}
              <div>
                <label htmlFor="file" className="block text-sm font-medium text-gray-700 mb-2">
                  Прикрепить файл:
                </label>
                <input
                  type="file"
                  id="file"
                  className="block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-md file:border-0
                    file:text-sm file:font-semibold
                    file:bg-blue-50 file:text-blue-700
                    hover:file:bg-blue-100
                    cursor-pointer"
                />
              </div>

              {/* Описание заказа */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Описание заказа:
                </label>
                <textarea
                  id="description"
                  rows={6}
                  className="block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Введите описание заказа..."
                ></textarea>
              </div>

              {/* Общее кол-во марок */}
              <div>
                <label htmlFor="marks" className="block text-sm font-medium text-gray-700 mb-2">
                  Общее кол-во марок:
                </label>
                <input
                  type="number"
                  id="marks"
                  min="0"
                  className="block w-full px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Введите количество марок"
                />
              </div>

              {/* Кнопка отправки */}
              <div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Отправить заказ
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

