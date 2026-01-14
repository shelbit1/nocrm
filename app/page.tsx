export default function Home() {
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
          <a href="/ruchnoy-zakaz" className="flex items-center gap-3 px-6 py-3 hover:bg-gray-700 transition-colors">
            <span className="text-lg">✍️</span>
            <span>Ручной заказ</span>
          </a>
          <a href="/" className="flex items-center gap-3 px-6 py-3 bg-gray-700 border-l-4 border-yellow-400">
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
          <h1 className="text-3xl font-semibold text-center mb-12 text-gray-800">
            Создать накладную
          </h1>

          <h2 className="text-2xl font-medium mb-8 text-gray-700">
            Выберите категорию маркировки:
          </h2>

          {/* Сетка карточек */}
          <div className="grid grid-cols-3 gap-6 max-w-6xl">
            {/* Обувь */}
            <div className="bg-white border-2 border-yellow-400 rounded-lg p-8 flex flex-col items-center justify-center h-48 cursor-not-allowed opacity-60">
              <div className="text-6xl mb-4">👟</div>
              <div className="text-lg font-medium text-gray-700">Обувь</div>
            </div>

            {/* Одежда */}
            <div className="bg-white border-2 border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center h-48 cursor-not-allowed opacity-60">
              <div className="text-6xl mb-4">🧥</div>
              <div className="text-lg font-medium text-gray-700">Одежда</div>
            </div>

            {/* Белье */}
            <div className="bg-white border-2 border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center h-48 cursor-not-allowed opacity-60">
              <div className="text-6xl mb-4">👔</div>
              <div className="text-lg font-medium text-gray-700">Белье</div>
            </div>

            {/* Духи */}
            <div className="bg-white border-2 border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center h-48 cursor-not-allowed opacity-60">
              <div className="text-6xl mb-4">💎</div>
              <div className="text-lg font-medium text-gray-700">Духи</div>
            </div>

            {/* Нижнее белье */}
            <div className="bg-white border-2 border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center h-48 cursor-not-allowed opacity-60">
              <div className="text-6xl mb-4">🩲</div>
              <div className="text-lg font-medium text-gray-700">Нижнее белье</div>
            </div>

            {/* Чулочно-носочные изделия */}
            <div className="bg-white border-2 border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center h-48 cursor-not-allowed opacity-60 relative">
              <span className="absolute top-2 right-2 text-xs bg-green-500 text-white px-2 py-1 rounded">New</span>
              <div className="text-6xl mb-4">🧦</div>
              <div className="text-lg font-medium text-gray-700 text-center">Чулочно-носочные изделия</div>
            </div>

            {/* Купальные принадлежности */}
            <div className="bg-white border-2 border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center h-48 cursor-not-allowed opacity-60 relative">
              <span className="absolute top-2 right-2 text-xs bg-green-500 text-white px-2 py-1 rounded">New</span>
              <div className="text-6xl mb-4">🩱</div>
              <div className="text-lg font-medium text-gray-700 text-center">Купальные принадлежности</div>
            </div>

            {/* Аксессуары */}
            <div className="bg-white border-2 border-gray-200 rounded-lg p-8 flex flex-col items-center justify-center h-48 cursor-not-allowed opacity-60 relative">
              <span className="absolute top-2 right-2 text-xs bg-green-500 text-white px-2 py-1 rounded">New</span>
              <div className="text-6xl mb-4">🎩</div>
              <div className="text-lg font-medium text-gray-700">Аксессуары</div>
              <div className="text-xs text-gray-400 mt-1 text-center">Чтобы активировать Windows, перейдите в раздел "Параметры"</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
