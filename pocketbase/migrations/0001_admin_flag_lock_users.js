migrate(
  (app) => {
    const users = app.findCollectionByNameOrId('users')

    if (!users.fields.getByName('is_admin')) {
      users.fields.add(new BoolField({ name: 'is_admin' }))
    }

    // Sem cadastro público: somente superusuário (painel Skip Cloud) cria contas.
    users.createRule = null
    // O próprio usuário não pode alterar o próprio papel administrativo.
    users.updateRule = 'id = @request.auth.id && @request.body.is_admin:changed = false'

    app.save(users)
  },
  (app) => {
    const users = app.findCollectionByNameOrId('users')

    users.fields.removeByName('is_admin')
    users.createRule = ''
    users.updateRule = 'id = @request.auth.id'

    app.save(users)
  },
)
