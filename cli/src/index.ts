#!/usr/bin/env node
import cac from 'cac'
import pkg from '../package.json' with { type: 'json' }

const cli = cac('cli-starter')

cli
  .command('hello [name]', 'Greet someone')
  .option('--shout', 'Shout the greeting')
  .action((name = 'world', options) => {
    const message = `Hello, ${name}!`
    console.log(options.shout ? message.toUpperCase() : message)
  })

cli.help()
cli.version(pkg.version)
cli.parse()

if (!cli.matchedCommand && !cli.options.help && !cli.options.version) {
  cli.outputHelp()
}
