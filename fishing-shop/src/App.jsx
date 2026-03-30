import { useEffect, useMemo, useRef, useState } from 'react'
import { ethers } from 'ethers'
import './App.css'

function App() {
  const [page, setPage] = useState('home')
  const [cart, setCart] = useState([])
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Все')

  const [deliveryData, setDeliveryData] = useState({
    city: '',
    warehouse: '',
    fullName: '',
    phone: '',
  })

  const [account, setAccount] = useState('')
  const [loading, setLoading] = useState(false)

  const [showCityDropdown, setShowCityDropdown] = useState(false)
  const [showWarehouseDropdown, setShowWarehouseDropdown] = useState(false)

  const cityRef = useRef(null)
  const warehouseRef = useRef(null)

  const merchantWallet = '0xCf9c5A7daE70Eb2b7634817DceA67c3446cD2f76'

  const cities = [
    'Киев',
    'Харьков',
    'Одесса',
    'Днепр',
    'Львов',
    'Запорожье',
    'Винница',
    'Полтава',
    'Чернигов',
    'Ивано-Франковск',
  ]

  const warehousesByCity = {
    Киев: [
      'Отделение №1, ул. Крещатик, 22',
      'Отделение №2, ул. Саксаганского, 13',
      'Почтомат №15, ТРЦ Lavina',
      'Отделение №8, Оболонский проспект, 1Б',
    ],
    Харьков: [
      'Отделение №1, ул. Сумская, 5',
      'Отделение №3, просп. Науки, 14',
    ],
    Одесса: [
      'Отделение №1, ул. Дерибасовская, 10',
      'Отделение №7, Французский бульвар, 22',
    ],
    Днепр: [
      'Отделение №2, ул. Центральная, 8',
      'Почтомат №9, ТЦ Мост-Сити',
    ],
    Львов: [
      'Отделение №1, просп. Свободы, 12',
      'Отделение №5, ул. Городоцкая, 45',
    ],
    Запорожье: ['Отделение №1, просп. Соборный, 77'],
    Винница: ['Отделение №2, ул. Соборная, 18'],
    Полтава: ['Отделение №1, ул. Европейская, 29'],
    Чернигов: ['Отделение №3, просп. Победы, 101'],
    'Ивано-Франковск': ['Отделение №1, ул. Независимости, 15'],
  }

  const products = [
    {
      id: 1,
      title: 'Спиннинг Shimano FX',
      category: 'Спиннинги',
      price: 0.15,
      image:
        'https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNjljYTVkMDZkNjAwODE5MThjNTAyMDMyNGJlZDIxODY6ZmlsZV8wMDAwMDAwMDU5OWM3MjBhYWJiYWY3NTQxMDNmMzE4YSIsInRzIjoiMjA1NDIiLCJwIjoicHlpIiwiY2lkIjoiMSIsInNpZyI6ImYzNTNmNDIxMDJiNDgzZWUxOGUyODlmMzliY2I2NjA3NjA1OWJmNjQ4MTkwZGQxNTE4NjBiYjc1NTEwY2JlNWYiLCJ2IjoiMCIsImdpem1vX2lkIjpudWxsLCJjcyI6bnVsbCwiY2RuIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9',
    },
    {
      id: 2,
      title: 'Катушка Daiwa 3000',
      category: 'Катушки',
      price: 0.18,
      image:
        'https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNjljYTVmNWY1ZjljODE5MWE5ZWYzN2JiZGUyN2ExYzU6ZmlsZV8wMDAwMDAwMDJmMDA3MWY0YjBiMjUxNjdkYjFiZjFhOSIsInRzIjoiMjA1NDIiLCJwIjoicHlpIiwiY2lkIjoiMSIsInNpZyI6IjFhMGEwMzBiNDIxZDk3ODJmM2M5NGU3OTFmZGQ5ZjUzYWU5ZDIwY2E1NDZmNWFmMzFiNDNhYjk5ZDIxYjFlMTkiLCJ2IjoiMCIsImdpem1vX2lkIjpudWxsLCJjcyI6bnVsbCwiY2RuIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9',
    },
    {
      id: 3,
      title: 'Набор воблеров',
      category: 'Приманки',
      price: 0.25,
      image:
        'https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNjljYTVmZThkM2QwODE5MWFhMzQ1ZDk0YjljMWJkMWQ6ZmlsZV8wMDAwMDAwMDYwNjQ3MWY0OGExOWZlNDBjOTExYmZmZCIsInRzIjoiMjA1NDIiLCJwIjoicHlpIiwiY2lkIjoiMSIsInNpZyI6ImEwNDYxNjRiM2ExZTA2YWU1ODdhYTY5MzlhZGU0MWRiZDlkNjU5YjBiZjM2Yzg0OTM1YTAwODVkZDRhYzdlODMiLCJ2IjoiMCIsImdpem1vX2lkIjpudWxsLCJjcyI6bnVsbCwiY2RuIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9',
    },
    {
      id: 4,
      title: 'Леска ProLine',
      category: 'Леска',
      price: 0.22,
      image:
        'https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNjljYTYwM2ZlMDVjODE5MTk5ZGNkMGVjOTI5YjhjZTc6ZmlsZV8wMDAwMDAwMDVkNzQ3MWY0OThlZWI1ZWZlNzI4OWY2ZSIsInRzIjoiMjA1NDIiLCJwIjoicHlpIiwiY2lkIjoiMSIsInNpZyI6IjQwNzhiNDIwZDU4OGFkOTMzMDgwMmVmYjY4NTgwZGU5YzJkODI1M2I0MmFmYmIwZDllZWZhNGQxNDNkMjdjYzciLCJ2IjoiMCIsImdpem1vX2lkIjpudWxsLCJjcyI6bnVsbCwiY2RuIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9',
    },
    {
      id: 5,
      title: 'Крючки Owner набор',
      category: 'Крючки',
      price: 0.35,
      image:
        'https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNjljYTYxMWJlYWUwODE5MWJmMDMyMTExNThiZDEyZDk6ZmlsZV8wMDAwMDAwMGY0NWM3MWY0YjY5YmNiNDcwYjg1Mjk0NSIsInRzIjoiMjA1NDIiLCJwIjoicHlpIiwiY2lkIjoiMSIsInNpZyI6IjllOTVjZWI4Y2NmZTFlZmNiZjIzNTFlODYwZTQwMjJhNzEyOWFjYWQ3NmNiMzQ4MmU4MDBjMDZhNThiY2VhMDUiLCJ2IjoiMCIsImdpem1vX2lkIjpudWxsLCJjcyI6bnVsbCwiY2RuIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9',
    },
    {
      id: 6,
      title: 'Фидерное удилище',
      category: 'Спиннинги',
      price: 0.29,
      image:
        'https://chatgpt.com/backend-api/estuary/public_content/enc/eyJpZCI6Im1fNjljYTYxZDUzZmU4ODE5MWIxNzVjYzQzNjVmZGQ0MGU6ZmlsZV8wMDAwMDAwMGQ1NDA3MjBhYTQyNDg1OWI2ZWUzOTE1ZCIsInRzIjoiMjA1NDIiLCJwIjoicHlpIiwiY2lkIjoiMSIsInNpZyI6IjA0ODBkNmM5YzQ4NDhjMjI3Zjc5MTgzMzRjYTAxYmFiNGM0ODEzZjZjNzJiMmYzYWVlM2MzZDU0YjNkMmVlZTQiLCJ2IjoiMCIsImdpem1vX2lkIjpudWxsLCJjcyI6bnVsbCwiY2RuIjpudWxsLCJjcCI6bnVsbCwibWEiOm51bGx9',
    },
  ]

  const categories = ['Все', 'Спиннинги', 'Катушки', 'Приманки', 'Леска', 'Крючки']

  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase())
      const matchesCategory =
        selectedCategory === 'Все' || item.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [search, selectedCategory])

  const filteredCities = cities
    .filter((city) => city.toLowerCase().includes(deliveryData.city.toLowerCase()))
    .slice(0, 6)

  const filteredWarehouses = (warehousesByCity[deliveryData.city] || [])
    .filter((item) => item.toLowerCase().includes(deliveryData.warehouse.toLowerCase()))
    .slice(0, 6)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (cityRef.current && !cityRef.current.contains(event.target)) {
        setShowCityDropdown(false)
      }

      if (warehouseRef.current && !warehouseRef.current.contains(event.target)) {
        setShowWarehouseDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const addToCart = (product) => {
    setCart((prev) => [...prev, product])
  }

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index))
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0)

  const login = () => {
    setIsLoggedIn(true)
    setPage('profile')
  }

  const logout = () => {
    setIsLoggedIn(false)
    setPage('home')
  }

  const resetFilters = () => {
    setSearch('')
    setSelectedCategory('Все')
  }

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert('MetaMask не установлен')
      return
    }

    try {
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      })
      setAccount(accounts[0])
    } catch (error) {
      console.error(error)
      alert('Не удалось подключить MetaMask')
    }
  }

  const handlePayment = async () => {
    if (!window.ethereum) {
      alert('MetaMask не установлен')
      return
    }

    if (cart.length === 0) {
      alert('Корзина пустая')
      return
    }

    if (
      !deliveryData.city ||
      !deliveryData.warehouse ||
      !deliveryData.fullName ||
      !deliveryData.phone
    ) {
      alert('Заполни все поля доставки')
      return
    }

    try {
      setLoading(true)

      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()

      const tx = await signer.sendTransaction({
        to: merchantWallet,
        value: ethers.parseEther(totalPrice.toFixed(4)),
      })

      await tx.wait()

      alert('Оплата прошла успешно')

      setCart([])
      setDeliveryData({
        city: '',
        warehouse: '',
        fullName: '',
        phone: '',
      })
      setShowCityDropdown(false)
      setShowWarehouseDropdown(false)
    } catch (error) {
      console.error(error)
      alert('Ошибка оплаты')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="logo">Fishing Shop</div>

        <nav className="nav">
          <button onClick={() => setPage('home')}>Home</button>
          <button onClick={() => setPage('cart')}>Cart ({cart.length})</button>
          <button onClick={() => setPage('profile')}>Profile</button>
        </nav>

        <div className="searchBox">
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={() => setPage('home')}>Search</button>
        </div>
      </header>

      <div className="layout">
        <aside className="sidebar">
          <h2>Категории</h2>

          <ul className="categoryList">
            {categories.map((cat) => (
              <li
                key={cat}
                className={selectedCategory === cat ? 'activeCategory' : ''}
                onClick={() => {
                  setSelectedCategory(cat)
                  setPage('home')
                }}
              >
                {cat}
              </li>
            ))}
          </ul>

          <button className="resetBtn" onClick={resetFilters}>
            Reset Filters
          </button>
        </aside>

        <main className="content">
          {page === 'home' && (
            <>
              <h1 className="pageTitle">Товары для рыбалки</h1>

              <div className="productsGrid">
                {filteredProducts.length === 0 ? (
                  <div className="box">
                    <p>Ничего не найдено</p>
                  </div>
                ) : (
                  filteredProducts.map((item) => (
                    <div className="card" key={item.id}>
                      <img src={item.image} alt={item.title} className="cardImage" />

                      <h3 className="cardTitle">{item.title}</h3>

                      <div className="stars">★★★★★</div>

                      <p className="price">{item.price} ETH</p>

                      <div className="cardBottom">
                        <button className="favBtn">♡</button>
                        <button className="buyBtn" onClick={() => addToCart(item)}>
                          В корзину
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}

          {page === 'cart' && (
            <div className="box">
              <h2>Корзина</h2>

              {cart.length === 0 ? (
                <p>Корзина пустая</p>
              ) : (
                <>
                  {cart.map((item, index) => (
                    <div className="cartItem" key={index}>
                      <div>
                        <div className="cartItemTitle">{item.title}</div>
                        <div className="cartItemPrice">{item.price} ETH</div>
                      </div>

                      <button className="deleteBtn" onClick={() => removeFromCart(index)}>
                        Удалить
                      </button>
                    </div>
                  ))}

                  <h3 className="total">Итого: {totalPrice.toFixed(2)} ETH</h3>

                  <div className="checkoutBox">
                    <h3>Доставка Новой почтой</h3>

                    <div className="formRow">
                      <div className="selectWrap" ref={cityRef}>
                        <input
                          type="text"
                          placeholder="Город"
                          value={deliveryData.city}
                          onFocus={() => setShowCityDropdown(true)}
                          onChange={(e) => {
                            setDeliveryData({
                              ...deliveryData,
                              city: e.target.value,
                              warehouse: '',
                            })
                            setShowCityDropdown(true)
                            setShowWarehouseDropdown(false)
                          }}
                        />

                        {showCityDropdown && deliveryData.city && filteredCities.length > 0 && (
                          <div className="dropdown">
                            {filteredCities.map((city) => (
                              <div
                                key={city}
                                className="dropdownItem"
                                onClick={() => {
                                  setDeliveryData({
                                    ...deliveryData,
                                    city,
                                    warehouse: '',
                                  })
                                  setShowCityDropdown(false)
                                  setShowWarehouseDropdown(false)
                                }}
                              >
                                {city}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="selectWrap" ref={warehouseRef}>
                        <input
                          type="text"
                          placeholder="Отделение"
                          value={deliveryData.warehouse}
                          disabled={!deliveryData.city}
                          onFocus={() => {
                            if (deliveryData.city) setShowWarehouseDropdown(true)
                          }}
                          onChange={(e) => {
                            setDeliveryData({
                              ...deliveryData,
                              warehouse: e.target.value,
                            })
                            setShowWarehouseDropdown(true)
                          }}
                        />

                        {showWarehouseDropdown &&
                          deliveryData.city &&
                          filteredWarehouses.length > 0 && (
                            <div className="dropdown">
                              {filteredWarehouses.map((warehouse) => (
                                <div
                                  key={warehouse}
                                  className="dropdownItem"
                                  onClick={() => {
                                    setDeliveryData({
                                      ...deliveryData,
                                      warehouse,
                                    })
                                    setShowWarehouseDropdown(false)
                                  }}
                                >
                                  {warehouse}
                                </div>
                              ))}
                            </div>
                          )}
                      </div>
                    </div>

                    <div className="formRow">
                      <input
                        type="text"
                        placeholder="ФИО"
                        value={deliveryData.fullName}
                        onChange={(e) =>
                          setDeliveryData({
                            ...deliveryData,
                            fullName: e.target.value,
                          })
                        }
                      />

                      <input
                        type="text"
                        placeholder="Телефон"
                        value={deliveryData.phone}
                        onChange={(e) =>
                          setDeliveryData({
                            ...deliveryData,
                            phone: e.target.value,
                          })
                        }
                      />
                    </div>

                    {!account ? (
                      <button className="mainBtn" onClick={connectWallet}>
                        Подключить MetaMask
                      </button>
                    ) : (
                      <p className="walletText">Кошелек: {account}</p>
                    )}

                    <button className="mainBtn" onClick={handlePayment} disabled={loading}>
                      {loading ? 'Оплата...' : `Оплатить ${totalPrice.toFixed(2)} ETH`}
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          {page === 'profile' && (
            <div className="box">
              <h2>Профиль</h2>

              {!isLoggedIn ? (
                <>
                  <p>Вы не вошли в аккаунт</p>
                  <button className="mainBtn" onClick={login}>
                    Войти
                  </button>
                </>
              ) : (
                <>
                  <p>
                    <strong>Имя:</strong> Alexandr
                  </p>
                  <p>
                    <strong>Статус:</strong> User
                  </p>
                  <button className="mainBtn" onClick={logout}>
                    Выйти
                  </button>
                </>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App