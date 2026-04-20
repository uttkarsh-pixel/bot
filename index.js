const mineflayer = require('mineflayer')

function startBot() {
  const bot = mineflayer.createBot({
    host: 'mineSML.play.hosting', // replace this
    port: 8779,
    username: 'Jason',
    auth: 'offline' // remove this if your server is premium
  })

  bot.on('spawn', () => {
    console.log('Jason joined the server')

    // Run commands after joining
    setTimeout(() => {
      bot.chat('/tp @s 100 100 150')
      bot.chat('/effect give @s saturation 1000000 1 true')
      bot.chat('/effect give @s regeneration 1000000 1 true')
    }, 3000)

    // Jump every 5 seconds
    setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 5000)

    // Random look around (anti-AFK)
    setInterval(() => {
      bot.look(
        Math.random() * Math.PI * 2,
        Math.random() * Math.PI / 2,
        true
      )
    }, 4000)
  })

  bot.on('end', () => {
    console.log('Bot disconnected. Reconnecting...')
    setTimeout(startBot, 5000)
  })

  bot.on('error', (err) => {
    console.log('Error:', err)
  })
}

startBot()
