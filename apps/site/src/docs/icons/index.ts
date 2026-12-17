import type { IconDoc, IconGroup } from '../types.ts';
import { anchor } from './anchor.ts';
import { apple } from './apple.ts';
import { arrowLeft } from './arrow-left.ts';
import { arrowRight } from './arrow-right.ts';
import { arrowUp } from './arrow-up.ts';
import { badgeCheck } from './badge-check.ts';
import { bag } from './bag.ts';
import { battery } from './battery.ts';
import { bell } from './bell.ts';
import { bike } from './bike.ts';
import { binary } from './binary.ts';
import { blocks } from './blocks.ts';
import { bolt } from './bolt.ts';
import { book } from './book.ts';
import { bookOpen } from './book-open.ts';
import { bookmark } from './bookmark.ts';
import { bot } from './bot.ts';
import { brain } from './brain.ts';
import { briefcase } from './briefcase.ts';
import { brush } from './brush.ts';
import { bug } from './bug.ts';
import { building } from './building.ts';
import { bus } from './bus.ts';
import { cake } from './cake.ts';
import { calculator } from './calculator.ts';
import { calendar } from './calendar.ts';
import { camera } from './camera.ts';
import { car } from './car.ts';
import { cart } from './cart.ts';
import { chartBar } from './chart-bar.ts';
import { chartLine } from './chart-line.ts';
import { chartPie } from './chart-pie.ts';
import { chat } from './chat.ts';
import { check } from './check.ts';
import { chefHat } from './chef-hat.ts';
import { chevronDown } from './chevron-down.ts';
import { circuitBoard } from './circuit-board.ts';
import { clipboard } from './clipboard.ts';
import { clock } from './clock.ts';
import { cloud } from './cloud.ts';
import { cloudLightning } from './cloud-lightning.ts';
import { cloudRain } from './cloud-rain.ts';
import { cloudSnow } from './cloud-snow.ts';
import { cloudSun } from './cloud-sun.ts';
import { code } from './code.ts';
import { coffee } from './coffee.ts';
import { copy } from './copy.ts';
import { cpu } from './cpu.ts';
import { crop } from './crop.ts';
import { crown } from './crown.ts';
import { cupSoda } from './cup-soda.ts';
import { database } from './database.ts';
import { dice } from './dice.ts';
import { discord } from './discord.ts';
import { discount } from './discount.ts';
import { download } from './download.ts';
import { droplet } from './droplet.ts';
import { edit } from './edit.ts';
import { expand } from './expand.ts';
import { externalLink } from './external-link.ts';
import { eye } from './eye.ts';
import { facebook } from './facebook.ts';
import { file } from './file.ts';
import { fileLock } from './file-lock.ts';
import { filter } from './filter.ts';
import { fingerprint } from './fingerprint.ts';
import { flag } from './flag.ts';
import { flame } from './flame.ts';
import { folder } from './folder.ts';
import { frown } from './frown.ts';
import { gamepad } from './gamepad.ts';
import { gift } from './gift.ts';
import { gitBranch } from './git-branch.ts';
import { github } from './github.ts';
import { gitlab } from './gitlab.ts';
import { globe } from './globe.ts';
import { graduationCap } from './graduation-cap.ts';
import { handshake } from './handshake.ts';
import { headphones } from './headphones.ts';
import { heart } from './heart.ts';
import { home } from './home.ts';
import { image } from './image.ts';
import { instagram } from './instagram.ts';
import { key } from './key.ts';
import { laptop } from './laptop.ts';
import { layoutDashboard } from './layout-dashboard.ts';
import { layoutGrid } from './layout-grid.ts';
import { layoutList } from './layout-list.ts';
import { leaf } from './leaf.ts';
import { leetcode } from './leetcode.ts';
import { library } from './library.ts';
import { lightbulb } from './lightbulb.ts';
import { link } from './link.ts';
import { linkedin } from './linkedin.ts';
import { loader } from './loader.ts';
import { location } from './location.ts';
import { lock } from './lock.ts';
import { lockKeyhole } from './lock-keyhole.ts';
import { login } from './login.ts';
import { logout } from './logout.ts';
import { luggage } from './luggage.ts';
import { mail } from './mail.ts';
import { map } from './map.ts';
import { maximize } from './maximize.ts';
import { menu } from './menu.ts';
import { messageSquarePlus } from './message-square-plus.ts';
import { meta } from './meta.ts';
import { mic } from './mic.ts';
import { microscope } from './microscope.ts';
import { minimize } from './minimize.ts';
import { minus } from './minus.ts';
import { moon } from './moon.ts';
import { more } from './more.ts';
import { mountain } from './mountain.ts';
import { mousePointer } from './mouse-pointer.ts';
import { music } from './music.ts';
import { navigation } from './navigation.ts';
import { network } from './network.ts';
import { notebook } from './notebook.ts';
import { paintbrush } from './paintbrush.ts';
import { palette } from './palette.ts';
import { paperclip } from './paperclip.ts';
import { penTool } from './pen-tool.ts';
import { pencil } from './pencil.ts';
import { phone } from './phone.ts';
import { piggyBank } from './piggy-bank.ts';
import { pin } from './pin.ts';
import { pinterest } from './pinterest.ts';
import { pipette } from './pipette.ts';
import { pizza } from './pizza.ts';
import { plane } from './plane.ts';
import { play } from './play.ts';
import { plus } from './plus.ts';
import { presentation } from './presentation.ts';
import { puzzle } from './puzzle.ts';
import { reddit } from './reddit.ts';
import { refresh } from './refresh.ts';
import { rocket } from './rocket.ts';
import { ruler } from './ruler.ts';
import { salad } from './salad.ts';
import { sandwich } from './sandwich.ts';
import { scanEye } from './scan-eye.ts';
import { scanFace } from './scan-face.ts';
import { school } from './school.ts';
import { search } from './search.ts';
import { send } from './send.ts';
import { server } from './server.ts';
import { settings } from './settings.ts';
import { shapes } from './shapes.ts';
import { share } from './share.ts';
import { shield } from './shield.ts';
import { shieldAlert } from './shield-alert.ts';
import { shieldCheck } from './shield-check.ts';
import { ship } from './ship.ts';
import { sidebar } from './sidebar.ts';
import { slack } from './slack.ts';
import { smile } from './smile.ts';
import { sparkles } from './sparkles.ts';
import { spotify } from './spotify.ts';
import { stackoverflow } from './stackoverflow.ts';
import { star } from './star.ts';
import { store } from './store.ts';
import { sun } from './sun.ts';
import { target } from './target.ts';
import { terminal } from './terminal.ts';
import { thumbsDown } from './thumbs-down.ts';
import { thumbsUp } from './thumbs-up.ts';
import { ticket } from './ticket.ts';
import { tiktok } from './tiktok.ts';
import { train } from './train.ts';
import { trash } from './trash.ts';
import { treePine } from './tree-pine.ts';
import { trendingDown } from './trending-down.ts';
import { trendingUp } from './trending-up.ts';
import { trophy } from './trophy.ts';
import { truck } from './truck.ts';
import { twitterX } from './twitter-x.ts';
import { umbrella } from './umbrella.ts';
import { upload } from './upload.ts';
import { user } from './user.ts';
import { userCheck } from './user-check.ts';
import { userRound } from './user-round.ts';
import { users } from './users.ts';
import { utensils } from './utensils.ts';
import { video } from './video.ts';
import { volume } from './volume.ts';
import { wandSparkles } from './wand-sparkles.ts';
import { webhook } from './webhook.ts';
import { whatsapp } from './whatsapp.ts';
import { wifi } from './wifi.ts';
import { wind } from './wind.ts';
import { wine } from './wine.ts';
import { workflow } from './workflow.ts';
import { x } from './x.ts';
import { youtube } from './youtube.ts';

/** The groups, in the order the nav shows them. */
export const ICON_GROUPS: readonly IconGroup[] = [
  'Navigation and layout',
  'User and authentication',
  'Actions and editing',
  'Communication and media',
  'Status, files and other',
  'More',
  'Technology and AI',
  'Design and creativity',
  'Business and analytics',
  'Transportation and travel',
  'Food and lifestyle',
  'Nature and weather',
  'Education and knowledge',
  'Security and privacy',
  'Interface and layout',
  'Miscellaneous and engagement',
  'Development and devices',
  'Play and objects',
  'Brands and social',
];

/** How a group is headed in the search, where the component groups also stand. */
export const iconGroupLabel = (group: IconGroup): string => `${group} icons`;

/** Every icon page, in nav order within its group. */
export const ICONS: readonly IconDoc[] = [
  menu,
  home,
  search,
  settings,
  bell,
  arrowLeft,
  arrowRight,
  arrowUp,
  chevronDown,
  more,
  user,
  users,
  userRound,
  login,
  logout,
  plus,
  minus,
  x,
  check,
  edit,
  trash,
  copy,
  download,
  upload,
  share,
  refresh,
  mail,
  chat,
  send,
  phone,
  video,
  image,
  camera,
  mic,
  volume,
  paperclip,
  heart,
  star,
  bookmark,
  calendar,
  clock,
  file,
  folder,
  lock,
  eye,
  filter,
  loader,
  bag,
  cart,
  discount,
  gift,
  store,
  piggyBank,
  location,
  globe,
  link,
  cloud,
  umbrella,
  sun,
  moon,
  wifi,
  battery,
  bolt,
  play,
  bot,
  brain,
  cpu,
  workflow,
  network,
  webhook,
  blocks,
  binary,
  circuitBoard,
  scanFace,
  palette,
  paintbrush,
  pencil,
  brush,
  wandSparkles,
  penTool,
  ruler,
  crop,
  pipette,
  shapes,
  chartBar,
  chartLine,
  chartPie,
  trendingUp,
  trendingDown,
  briefcase,
  building,
  presentation,
  target,
  handshake,
  car,
  plane,
  train,
  bus,
  truck,
  bike,
  ship,
  navigation,
  map,
  luggage,
  ticket,
  coffee,
  utensils,
  chefHat,
  pizza,
  sandwich,
  cake,
  apple,
  wine,
  cupSoda,
  salad,
  cloudSun,
  cloudRain,
  cloudSnow,
  cloudLightning,
  wind,
  droplet,
  flame,
  leaf,
  treePine,
  mountain,
  book,
  bookOpen,
  graduationCap,
  school,
  library,
  notebook,
  clipboard,
  lightbulb,
  calculator,
  microscope,
  key,
  fingerprint,
  shield,
  shieldAlert,
  shieldCheck,
  scanEye,
  lockKeyhole,
  fileLock,
  userCheck,
  badgeCheck,
  layoutDashboard,
  layoutGrid,
  layoutList,
  sidebar,
  maximize,
  minimize,
  expand,
  externalLink,
  thumbsUp,
  thumbsDown,
  messageSquarePlus,
  flag,
  pin,
  sparkles,
  smile,
  frown,
  crown,
  rocket,
  terminal,
  code,
  database,
  server,
  laptop,
  gitBranch,
  bug,
  mousePointer,
  trophy,
  gamepad,
  music,
  headphones,
  dice,
  puzzle,
  anchor,
  github,
  gitlab,
  leetcode,
  stackoverflow,
  linkedin,
  instagram,
  facebook,
  meta,
  twitterX,
  youtube,
  tiktok,
  reddit,
  pinterest,
  discord,
  slack,
  whatsapp,
  spotify,
];
