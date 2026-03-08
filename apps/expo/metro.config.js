const { getDefaultConfig } = require('expo/metro-config')
const { withNativeWind } = require('nativewind/metro')
const path = require('path')

const projectRoot = __dirname
const workspaceRoot = path.resolve(projectRoot, '../..')

const config = getDefaultConfig(projectRoot, { isCSSEnabled: true })
const globalCSS = path.resolve(
  workspaceRoot,
  'packages/app/config/tailwind/global.css'
)
const tailwindConfigPath = path.resolve(projectRoot, 'tailwind.config.js')

config.watchFolders = [workspaceRoot]
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules')
]
config.resolver.disableHierarchicalLookup = true

const withNativewindConfig = withNativeWind(config, {
  input: globalCSS,
  configPath: tailwindConfigPath,
  inlineRem: 16
})

withNativewindConfig.transformer = {
  ...withNativewindConfig.transformer,
  _expoRelativeProjectRoot: projectRoot
}

module.exports = withNativewindConfig
