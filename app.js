const AUTORA = "Pamela Freitas Moreira";

const h = React.createElement;

function App() {

    const [items, setItems] = React.useState([]);
    const [q, Q] = React.useState('');
    const [cat, C] = React.useState('');
    const [sort, S] = React.useState('desc');
    const [status, T] = React.useState('Carregando notícias…');

    React.useEffect(() => {
        fetch('noticias.json')
            .then(r => {
                if (!r.ok) throw Error(r.status);
                return r.json();
            })
            .then(d => {
                setItems(d);
                T('');
            })
            .catch(() => T('Não foi possível carregar as notícias.'));
    }, []);

    const normalizar = texto => String(texto || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

    const cats = [...new Set(
        items.map(x => x.categoria).filter(Boolean)
    )].sort((a,b) => a.localeCompare(b, 'pt-BR'));

    const filtered = items.filter(x =>
        (!cat || x.categoria === cat) &&
        normalizar([
            x.titulo,
            x.resumo,
            x.categoria,
            x.titulo_original,
            x.resumo_original
        ].join(' ')).includes(normalizar(q))
    ).sort((a,b) =>
        sort === 'desc'
            ? (b.data || '').localeCompare(a.data || '')
            : (a.data || '').localeCompare(b.data || '')
    );

    return h(React.Fragment, null,

        h('header', {className: 'hero'},

            h('nav', {className: 'navbar'},

                h('div', {className: 'brand'},
                    h('span', {className: 'orbit'}, '◎'),
                    'RADAR CIENTÍFICO'
                ),

                h('div', {className: 'live'},
                    h('span', {className: 'dot'}),
                    'FONTE: NASA'
                )
            ),

            h('div', {className: 'hero-content'},

                h('span', {className: 'eyebrow'},
                    'Ciência • Espaço • Inovação'
                ),

                h('h1', null, 'Além da Terra'),

                h('p', null,
                    'O universo está em constante descoberta. Explore as notícias e pesquisas que transformam nossa compreensão do cosmos.'
                )
            )
        ),

        h('main', null,

            h('span', {className: 'eyebrow'},
                'Explore o conhecimento'
            ),

            h('h2', {className: 'section-title'},
                'Últimas descobertas'
            ),

            h('p', {className: 'muted'},
                'Notícias coletadas automaticamente da NASA, com tradução automática para português.'
            ),

            h('section', {
                className: 'controls',
                'aria-label': 'Filtros'
            },

                h('input', {
                    placeholder: 'Pesquisar no universo científico…',
                    'aria-label': 'Pesquisar notícias',
                    value: q,
                    onChange: e => Q(e.target.value)
                }),

                h('select', {
                    'aria-label': 'Categoria',
                    value: cat,
                    onChange: e => C(e.target.value)
                },
                    h('option', {value: ''}, 'Todas as categorias'),
                    ...cats.map(c =>
                        h('option', {key: c, value: c}, c)
                    )
                ),

                h('select', {
                    'aria-label': 'Ordenação',
                    value: sort,
                    onChange: e => S(e.target.value)
                },
                    h('option', {value: 'desc'}, 'Mais recentes'),
                    h('option', {value: 'asc'}, 'Mais antigas')
                )
            ),

            h('p', {className: 'muted', role: 'status'},
                status || `${filtered.length} de ${items.length} notícias encontradas`
            ),

            !status && filtered.length === 0
                ? h('div', {className: 'empty'},
                    'Nenhuma notícia encontrada. Experimente outra pesquisa ou categoria.'
                  )
                : null,

            h('section', {className: 'grid'},

                ...filtered.map((x, i) =>

                    h('article', {key: x.link},

                        h('div', {className: 'card-cover'},
                          x.imagem ? h('img', {
                              src: x.imagem,
                              alt: x.titulo,
                              loading: 'lazy',
                              onError: e => {
                                  e.currentTarget.style.display = 'none';
                              }
                          }) : null
                      ),

                        h('div', {className: 'card-body'},

                            h('span', {className: 'tag'},
                                x.categoria || 'Ciência'
                            ),

                            h('h2', null, x.titulo),

                            h('span', {className: 'date'},
                                x.data
                                    ? new Date(x.data).toLocaleDateString('pt-BR', {
                                        timeZone: 'UTC'
                                      })
                                    : 'Data não informada'
                            ),

                            h('p', {className: 'summary'},
                                x.resumo || 'Resumo não disponível.'
                            ),

                            h('div', {className: 'card-footer'},

                                h('span', {className: 'muted'},
                                    x.fonte
                                ),

                                h('a', {
                                    href: x.link,
                                    target: '_blank',
                                    rel: 'noopener noreferrer'
                                }, 'Publicação original ↗')
                            )
                        )
                    )
                )
            ),

            h('footer', null,

                'RADAR CIENTÍFICO — ALÉM DA TERRA',

                h('p', null,
                    'Projeto acadêmico • IFTM • Ciência de Dados'
                ),

                h('p', null, AUTORA),

                h('p', null,
                    'Fonte de dados: NASA'
                ),

                h('p', null,
                    'Traduções automáticas podem apresentar imprecisões. Em caso de indisponibilidade, o conteúdo original é preservado.'
                ),

                h('p', null,
                    'Imagem de fundo: Unsplash'
                )
            )
        )
    );
}

ReactDOM.createRoot(
    document.getElementById('root')
).render(h(App));
