import type { IconDoc, IconGroup } from '../types.ts';
import { accessibility } from './accessibility.ts';
import { activity } from './activity.ts';
import { addressBook } from './address-book.ts';
import { airplay } from './airplay.ts';
import { alarmAdd } from './alarm-add.ts';
import { alertOctagon } from './alert-octagon.ts';
import { alignBottom } from './align-bottom.ts';
import { alignCenter } from './align-center.ts';
import { alignHorizontalCenter } from './align-horizontal-center.ts';
import { alignLeft } from './align-left.ts';
import { alignRight } from './align-right.ts';
import { alignTop } from './align-top.ts';
import { alignVerticalCenter } from './align-vertical-center.ts';
import { anchor } from './anchor.ts';
import { apple } from './apple.ts';
import { apps } from './apps.ts';
import { archive } from './archive.ts';
import { arrowDown } from './arrow-down.ts';
import { arrowDownLeft } from './arrow-down-left.ts';
import { arrowDownRight } from './arrow-down-right.ts';
import { arrowLeft } from './arrow-left.ts';
import { arrowLeftRight } from './arrow-left-right.ts';
import { arrowRight } from './arrow-right.ts';
import { arrowUp } from './arrow-up.ts';
import { arrowUpLeft } from './arrow-up-left.ts';
import { arrowUpRight } from './arrow-up-right.ts';
import { arrowsUpDown } from './arrows-up-down.ts';
import { aspectRatio } from './aspect-ratio.ts';
import { asterisk } from './asterisk.ts';
import { at } from './at.ts';
import { atom } from './atom.ts';
import { award } from './award.ts';
import { backpack } from './backpack.ts';
import { badgeCheck } from './badge-check.ts';
import { bag } from './bag.ts';
import { balloon } from './balloon.ts';
import { ban } from './ban.ts';
import { bank } from './bank.ts';
import { barcode } from './barcode.ts';
import { baseball } from './baseball.ts';
import { basket } from './basket.ts';
import { basketball } from './basketball.ts';
import { battery } from './battery.ts';
import { batteryLow } from './battery-low.ts';
import { bed } from './bed.ts';
import { bell } from './bell.ts';
import { bellOff } from './bell-off.ts';
import { bellRing } from './bell-ring.ts';
import { bike } from './bike.ts';
import { binary } from './binary.ts';
import { binoculars } from './binoculars.ts';
import { blocks } from './blocks.ts';
import { bluetooth } from './bluetooth.ts';
import { bluetoothOff } from './bluetooth-off.ts';
import { bold } from './bold.ts';
import { bolt } from './bolt.ts';
import { bomb } from './bomb.ts';
import { book } from './book.ts';
import { bookOpen } from './book-open.ts';
import { bookmark } from './bookmark.ts';
import { bookmarkPlus } from './bookmark-plus.ts';
import { borderAll } from './border-all.ts';
import { borderBottom } from './border-bottom.ts';
import { borderLeft } from './border-left.ts';
import { borderNone } from './border-none.ts';
import { borderRight } from './border-right.ts';
import { borderStyle } from './border-style.ts';
import { borderTop } from './border-top.ts';
import { bot } from './bot.ts';
import { box } from './box.ts';
import { braces } from './braces.ts';
import { brain } from './brain.ts';
import { briefcase } from './briefcase.ts';
import { brush } from './brush.ts';
import { bug } from './bug.ts';
import { building } from './building.ts';
import { bus } from './bus.ts';
import { cake } from './cake.ts';
import { calculator } from './calculator.ts';
import { calendar } from './calendar.ts';
import { calendarClock } from './calendar-clock.ts';
import { calendarMinus } from './calendar-minus.ts';
import { calendarX } from './calendar-x.ts';
import { camera } from './camera.ts';
import { cameraOff } from './camera-off.ts';
import { car } from './car.ts';
import { caretDown } from './caret-down.ts';
import { caretLeft } from './caret-left.ts';
import { caretRight } from './caret-right.ts';
import { caretUp } from './caret-up.ts';
import { cart } from './cart.ts';
import { cash } from './cash.ts';
import { cast } from './cast.ts';
import { cat } from './cat.ts';
import { chartArea } from './chart-area.ts';
import { chartBar } from './chart-bar.ts';
import { chartLine } from './chart-line.ts';
import { chartPie } from './chart-pie.ts';
import { chat } from './chat.ts';
import { chatDots } from './chat-dots.ts';
import { chatOff } from './chat-off.ts';
import { chatQuote } from './chat-quote.ts';
import { check } from './check.ts';
import { checkbox } from './checkbox.ts';
import { chefHat } from './chef-hat.ts';
import { chevronDoubleLeft } from './chevron-double-left.ts';
import { chevronDoubleRight } from './chevron-double-right.ts';
import { chevronDoubleUp } from './chevron-double-up.ts';
import { chevronDown } from './chevron-down.ts';
import { chevronLeft } from './chevron-left.ts';
import { chevronRight } from './chevron-right.ts';
import { chevronUp } from './chevron-up.ts';
import { church } from './church.ts';
import { circle } from './circle.ts';
import { circuitBoard } from './circuit-board.ts';
import { clipboard } from './clipboard.ts';
import { clock } from './clock.ts';
import { cloud } from './cloud.ts';
import { cloudCheck } from './cloud-check.ts';
import { cloudLightning } from './cloud-lightning.ts';
import { cloudOff } from './cloud-off.ts';
import { cloudRain } from './cloud-rain.ts';
import { cloudSnow } from './cloud-snow.ts';
import { cloudSun } from './cloud-sun.ts';
import { clover } from './clover.ts';
import { code } from './code.ts';
import { coffee } from './coffee.ts';
import { coins } from './coins.ts';
import { collapse } from './collapse.ts';
import { columns } from './columns.ts';
import { command } from './command.ts';
import { compass } from './compass.ts';
import { contrast } from './contrast.ts';
import { cookie } from './cookie.ts';
import { copy } from './copy.ts';
import { copyright } from './copyright.ts';
import { cornerDownLeft } from './corner-down-left.ts';
import { cornerDownRight } from './corner-down-right.ts';
import { cornerLeftUp } from './corner-left-up.ts';
import { cornerRightUp } from './corner-right-up.ts';
import { cpu } from './cpu.ts';
import { creditCard } from './credit-card.ts';
import { crop } from './crop.ts';
import { cross } from './cross.ts';
import { crosshair } from './crosshair.ts';
import { crown } from './crown.ts';
import { cube } from './cube.ts';
import { cupSoda } from './cup-soda.ts';
import { currencyDollar } from './currency-dollar.ts';
import { currencyRupee } from './currency-rupee.ts';
import { cursorText } from './cursor-text.ts';
import { database } from './database.ts';
import { databaseCheck } from './database-check.ts';
import { databaseSearch } from './database-search.ts';
import { databaseSettings } from './database-settings.ts';
import { desk } from './desk.ts';
import { diamond } from './diamond.ts';
import { dice } from './dice.ts';
import { disc } from './disc.ts';
import { discord } from './discord.ts';
import { discount } from './discount.ts';
import { divide } from './divide.ts';
import { dna } from './dna.ts';
import { doorOpen } from './door-open.ts';
import { download } from './download.ts';
import { drone } from './drone.ts';
import { droplet } from './droplet.ts';
import { edit } from './edit.ts';
import { editOff } from './edit-off.ts';
import { egg } from './egg.ts';
import { eject } from './eject.ts';
import { elevator } from './elevator.ts';
import { ellipsisVertical } from './ellipsis-vertical.ts';
import { envelopeOpen } from './envelope-open.ts';
import { equal } from './equal.ts';
import { eraser } from './eraser.ts';
import { exclamation } from './exclamation.ts';
import { expand } from './expand.ts';
import { externalLink } from './external-link.ts';
import { eye } from './eye.ts';
import { eyeClosed } from './eye-closed.ts';
import { faceNeutral } from './face-neutral.ts';
import { facebook } from './facebook.ts';
import { fastForward } from './fast-forward.ts';
import { feather } from './feather.ts';
import { file } from './file.ts';
import { fileCheck } from './file-check.ts';
import { fileCode } from './file-code.ts';
import { fileExcel } from './file-excel.ts';
import { fileImage } from './file-image.ts';
import { fileLock } from './file-lock.ts';
import { fileMinus } from './file-minus.ts';
import { filePdf } from './file-pdf.ts';
import { filePlus } from './file-plus.ts';
import { fileSearch } from './file-search.ts';
import { fileText } from './file-text.ts';
import { fileVideo } from './file-video.ts';
import { fileWord } from './file-word.ts';
import { fileX } from './file-x.ts';
import { filter } from './filter.ts';
import { fingerprint } from './fingerprint.ts';
import { fireExtinguisher } from './fire-extinguisher.ts';
import { firstAidKit } from './first-aid-kit.ts';
import { fish } from './fish.ts';
import { flag } from './flag.ts';
import { flame } from './flame.ts';
import { flashOff } from './flash-off.ts';
import { flask } from './flask.ts';
import { flower } from './flower.ts';
import { folder } from './folder.ts';
import { folderCheck } from './folder-check.ts';
import { folderMinus } from './folder-minus.ts';
import { folderOpen } from './folder-open.ts';
import { folderPlus } from './folder-plus.ts';
import { folderUser } from './folder-user.ts';
import { folderX } from './folder-x.ts';
import { football } from './football.ts';
import { forum } from './forum.ts';
import { forward } from './forward.ts';
import { frown } from './frown.ts';
import { mathFunction } from './function.ts';
import { funnelX } from './funnel-x.ts';
import { gamepad } from './gamepad.ts';
import { gauge } from './gauge.ts';
import { gavel } from './gavel.ts';
import { ghost } from './ghost.ts';
import { gif } from './gif.ts';
import { gift } from './gift.ts';
import { gitBranch } from './git-branch.ts';
import { gitCommit } from './git-commit.ts';
import { gitFork } from './git-fork.ts';
import { gitMerge } from './git-merge.ts';
import { gitPullRequest } from './git-pull-request.ts';
import { github } from './github.ts';
import { gitlab } from './gitlab.ts';
import { globe } from './globe.ts';
import { gps } from './gps.ts';
import { graduationCap } from './graduation-cap.ts';
import { gripHorizontal } from './grip-horizontal.ts';
import { gripVertical } from './grip-vertical.ts';
import { h } from './h.ts';
import { hamburger } from './hamburger.ts';
import { hammer } from './hammer.ts';
import { handshake } from './handshake.ts';
import { hardDrive } from './hard-drive.ts';
import { hash } from './hash.ts';
import { hd } from './hd.ts';
import { heading } from './heading.ts';
import { headphones } from './headphones.ts';
import { headset } from './headset.ts';
import { heart } from './heart.ts';
import { heartBroken } from './heart-broken.ts';
import { heartPlus } from './heart-plus.ts';
import { helicopter } from './helicopter.ts';
import { hexagon } from './hexagon.ts';
import { history } from './history.ts';
import { home } from './home.ts';
import { homeHeart } from './home-heart.ts';
import { homePlus } from './home-plus.ts';
import { hospital } from './hospital.ts';
import { iceCream } from './ice-cream.ts';
import { idCard } from './id-card.ts';
import { image } from './image.ts';
import { imageAdd } from './image-add.ts';
import { inbox } from './inbox.ts';
import { infinity } from './infinity.ts';
import { info } from './info.ts';
import { instagram } from './instagram.ts';
import { italic } from './italic.ts';
import { key } from './key.ts';
import { keyboard } from './keyboard.ts';
import { keyboardOff } from './keyboard-off.ts';
import { lamp } from './lamp.ts';
import { language } from './language.ts';
import { laptop } from './laptop.ts';
import { lasso } from './lasso.ts';
import { layers } from './layers.ts';
import { layoutDashboard } from './layout-dashboard.ts';
import { layoutGrid } from './layout-grid.ts';
import { layoutList } from './layout-list.ts';
import { leaf } from './leaf.ts';
import { leetcode } from './leetcode.ts';
import { library } from './library.ts';
import { lightbulb } from './lightbulb.ts';
import { link } from './link.ts';
import { linkOff } from './link-off.ts';
import { linkedin } from './linkedin.ts';
import { list } from './list.ts';
import { listCheck } from './list-check.ts';
import { listOrdered } from './list-ordered.ts';
import { loader } from './loader.ts';
import { location } from './location.ts';
import { lock } from './lock.ts';
import { lockKeyhole } from './lock-keyhole.ts';
import { lockOpen } from './lock-open.ts';
import { login } from './login.ts';
import { logout } from './logout.ts';
import { luggage } from './luggage.ts';
import { magnet } from './magnet.ts';
import { mail } from './mail.ts';
import { mailCheck } from './mail-check.ts';
import { mailPlus } from './mail-plus.ts';
import { mailX } from './mail-x.ts';
import { mailbox } from './mailbox.ts';
import { map } from './map.ts';
import { mapPinPlus } from './map-pin-plus.ts';
import { markdown } from './markdown.ts';
import { maximize } from './maximize.ts';
import { medal } from './medal.ts';
import { memory } from './memory.ts';
import { menu } from './menu.ts';
import { messageAlert } from './message-alert.ts';
import { messageCheck } from './message-check.ts';
import { messageQuestion } from './message-question.ts';
import { messageSquarePlus } from './message-square-plus.ts';
import { messageText } from './message-text.ts';
import { meta } from './meta.ts';
import { mic } from './mic.ts';
import { micOff } from './mic-off.ts';
import { microscope } from './microscope.ts';
import { minimize } from './minimize.ts';
import { minus } from './minus.ts';
import { monitor } from './monitor.ts';
import { moon } from './moon.ts';
import { more } from './more.ts';
import { mosque } from './mosque.ts';
import { mountain } from './mountain.ts';
import { mouse } from './mouse.ts';
import { mousePointer } from './mouse-pointer.ts';
import { move } from './move.ts';
import { music } from './music.ts';
import { navigation } from './navigation.ts';
import { network } from './network.ts';
import { newspaper } from './newspaper.ts';
import { notebook } from './notebook.ts';
import { octagon } from './octagon.ts';
import { omega } from './omega.ts';
import { opacity } from './opacity.ts';
import { parcel } from './package.ts';
import { paintBucket } from './paint-bucket.ts';
import { paintRoller } from './paint-roller.ts';
import { paintbrush } from './paintbrush.ts';
import { palette } from './palette.ts';
import { paperclip } from './paperclip.ts';
import { paragraph } from './paragraph.ts';
import { pause } from './pause.ts';
import { paw } from './paw.ts';
import { pen } from './pen.ts';
import { penTool } from './pen-tool.ts';
import { pencil } from './pencil.ts';
import { pentagon } from './pentagon.ts';
import { person } from './person.ts';
import { personExclamation } from './person-exclamation.ts';
import { personHeart } from './person-heart.ts';
import { personOff } from './person-off.ts';
import { phone } from './phone.ts';
import { phoneIncoming } from './phone-incoming.ts';
import { phoneOff } from './phone-off.ts';
import { phoneOutgoing } from './phone-outgoing.ts';
import { phonePlus } from './phone-plus.ts';
import { phoneX } from './phone-x.ts';
import { pictureInPicture } from './picture-in-picture.ts';
import { piggyBank } from './piggy-bank.ts';
import { pill } from './pill.ts';
import { pin } from './pin.ts';
import { pinOff } from './pin-off.ts';
import { pinterest } from './pinterest.ts';
import { pipette } from './pipette.ts';
import { pizza } from './pizza.ts';
import { plane } from './plane.ts';
import { planet } from './planet.ts';
import { play } from './play.ts';
import { playlist } from './playlist.ts';
import { plug } from './plug.ts';
import { plus } from './plus.ts';
import { plusMinus } from './plus-minus.ts';
import { pointer } from './pointer.ts';
import { presentation } from './presentation.ts';
import { printer } from './printer.ts';
import { puzzle } from './puzzle.ts';
import { qrCode } from './qr-code.ts';
import { questionMark } from './question-mark.ts';
import { quote } from './quote.ts';
import { radar } from './radar.ts';
import { radio } from './radio.ts';
import { rainbow } from './rainbow.ts';
import { receipt } from './receipt.ts';
import { record } from './record.ts';
import { rectangle } from './rectangle.ts';
import { recycle } from './recycle.ts';
import { reddit } from './reddit.ts';
import { redo } from './redo.ts';
import { refresh } from './refresh.ts';
import { repeat } from './repeat.ts';
import { reply } from './reply.ts';
import { replyAll } from './reply-all.ts';
import { resize } from './resize.ts';
import { rewind } from './rewind.ts';
import { road } from './road.ts';
import { rocket } from './rocket.ts';
import { rotateLeft } from './rotate-left.ts';
import { rotateRight } from './rotate-right.ts';
import { router } from './router.ts';
import { rows } from './rows.ts';
import { rss } from './rss.ts';
import { ruler } from './ruler.ts';
import { run } from './run.ts';
import { sailboat } from './sailboat.ts';
import { salad } from './salad.ts';
import { sandwich } from './sandwich.ts';
import { satellite } from './satellite.ts';
import { save } from './save.ts';
import { scale } from './scale.ts';
import { scan } from './scan.ts';
import { scanEye } from './scan-eye.ts';
import { scanFace } from './scan-face.ts';
import { school } from './school.ts';
import { scissors } from './scissors.ts';
import { scooter } from './scooter.ts';
import { search } from './search.ts';
import { selector } from './selector.ts';
import { send } from './send.ts';
import { server } from './server.ts';
import { settings } from './settings.ts';
import { shadow } from './shadow.ts';
import { shapes } from './shapes.ts';
import { share } from './share.ts';
import { shield } from './shield.ts';
import { shieldAlert } from './shield-alert.ts';
import { shieldCheck } from './shield-check.ts';
import { shieldLock } from './shield-lock.ts';
import { shieldOff } from './shield-off.ts';
import { shieldPlus } from './shield-plus.ts';
import { shieldX } from './shield-x.ts';
import { ship } from './ship.ts';
import { shirt } from './shirt.ts';
import { shoppingCartMinus } from './shopping-cart-minus.ts';
import { shuffle } from './shuffle.ts';
import { sidebar } from './sidebar.ts';
import { signature } from './signature.ts';
import { simCard } from './sim-card.ts';
import { sitemap } from './sitemap.ts';
import { skipBack } from './skip-back.ts';
import { skipForward } from './skip-forward.ts';
import { skull } from './skull.ts';
import { slack } from './slack.ts';
import { slash } from './slash.ts';
import { smile } from './smile.ts';
import { snowflake } from './snowflake.ts';
import { solarPanel } from './solar-panel.ts';
import { sparkles } from './sparkles.ts';
import { speaker } from './speaker.ts';
import { spotify } from './spotify.ts';
import { square } from './square.ts';
import { squareOff } from './square-off.ts';
import { stackoverflow } from './stackoverflow.ts';
import { stairs } from './stairs.ts';
import { star } from './star.ts';
import { starHalf } from './star-half.ts';
import { stethoscope } from './stethoscope.ts';
import { sticker } from './sticker.ts';
import { stop } from './stop.ts';
import { store } from './store.ts';
import { strikethrough } from './strikethrough.ts';
import { subscript } from './subscript.ts';
import { sun } from './sun.ts';
import { superscript } from './superscript.ts';
import { syringe } from './syringe.ts';
import { table } from './table.ts';
import { tablet } from './tablet.ts';
import { tag } from './tag.ts';
import { target } from './target.ts';
import { tennisBall } from './tennis-ball.ts';
import { tent } from './tent.ts';
import { terminal } from './terminal.ts';
import { text } from './text.ts';
import { textAlignJustify } from './text-align-justify.ts';
import { textWrap } from './text-wrap.ts';
import { thermometer } from './thermometer.ts';
import { thumbsDown } from './thumbs-down.ts';
import { thumbsUp } from './thumbs-up.ts';
import { ticket } from './ticket.ts';
import { tiktok } from './tiktok.ts';
import { timeline } from './timeline.ts';
import { timer } from './timer.ts';
import { toggleLeft } from './toggle-left.ts';
import { toggleRight } from './toggle-right.ts';
import { tools } from './tools.ts';
import { tornado } from './tornado.ts';
import { trademark } from './trademark.ts';
import { train } from './train.ts';
import { translate } from './translate.ts';
import { trash } from './trash.ts';
import { tree } from './tree.ts';
import { treePine } from './tree-pine.ts';
import { trendingDown } from './trending-down.ts';
import { trendingUp } from './trending-up.ts';
import { triangle } from './triangle.ts';
import { trophy } from './trophy.ts';
import { truck } from './truck.ts';
import { tv } from './tv.ts';
import { twitterX } from './twitter-x.ts';
import { umbrella } from './umbrella.ts';
import { underline } from './underline.ts';
import { undo } from './undo.ts';
import { upload } from './upload.ts';
import { usb } from './usb.ts';
import { user } from './user.ts';
import { userCheck } from './user-check.ts';
import { userLock } from './user-lock.ts';
import { userMinus } from './user-minus.ts';
import { userRound } from './user-round.ts';
import { userSearch } from './user-search.ts';
import { userSettings } from './user-settings.ts';
import { userShield } from './user-shield.ts';
import { userStar } from './user-star.ts';
import { userX } from './user-x.ts';
import { users } from './users.ts';
import { utensils } from './utensils.ts';
import { video } from './video.ts';
import { videoOff } from './video-off.ts';
import { virus } from './virus.ts';
import { voicemail } from './voicemail.ts';
import { volume } from './volume.ts';
import { volumeDown } from './volume-down.ts';
import { volumeMute } from './volume-mute.ts';
import { volumeOff } from './volume-off.ts';
import { wallet } from './wallet.ts';
import { wandSparkles } from './wand-sparkles.ts';
import { warning } from './warning.ts';
import { watch } from './watch.ts';
import { webhook } from './webhook.ts';
import { weight } from './weight.ts';
import { whatsapp } from './whatsapp.ts';
import { wifi } from './wifi.ts';
import { wifiOff } from './wifi-off.ts';
import { wind } from './wind.ts';
import { window } from './window.ts';
import { wine } from './wine.ts';
import { workflow } from './workflow.ts';
import { wrench } from './wrench.ts';
import { x } from './x.ts';
import { youtube } from './youtube.ts';
import { zoomOut } from './zoom-out.ts';

export const ICON_GROUPS: readonly IconGroup[] = [
  'Navigation',
  'Actions',
  'Status',
  'Layout',
  'Files',
  'Typography',
  'Design',
  'People',
  'Communication',
  'Media',
  'Devices',
  'Development',
  'Security',
  'Time',
  'Shopping',
  'Business',
  'Places',
  'Travel',
  'Buildings',
  'Weather',
  'Nature',
  'Health',
  'Objects',
  'Education',
  'Play',
  'Food',
  'Brands and social',
];

export const iconGroupLabel = (group: IconGroup): string => `${group} icons`;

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
  chevronRight,
  chevronLeft,
  ellipsisVertical,
  arrowDown,
  chevronUp,
  chevronDoubleRight,
  chevronDoubleLeft,
  arrowUpRight,
  chevronDoubleUp,
  arrowDownRight,
  arrowUpLeft,
  arrowDownLeft,
  arrowsUpDown,
  caretDown,
  caretRight,
  caretUp,
  caretLeft,
  arrowLeftRight,
  selector,
  move,
  cornerDownLeft,
  cornerDownRight,
  cornerLeftUp,
  cornerRightUp,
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
  link,
  scissors,
  zoomOut,
  save,
  undo,
  linkOff,
  rotateLeft,
  redo,
  rotateRight,
  gripVertical,
  toggleRight,
  toggleLeft,
  pinOff,
  translate,
  parcel,
  scan,
  apps,
  bellRing,
  bookmarkPlus,
  accessibility,
  scale,
  shadow,
  checkbox,
  weight,
  alarmAdd,
  eyeClosed,
  gripHorizontal,
  shieldOff,
  shieldPlus,
  heart,
  star,
  bookmark,
  filter,
  loader,
  info,
  warning,
  questionMark,
  exclamation,
  ban,
  starHalf,
  heartBroken,
  alertOctagon,
  slash,
  layoutDashboard,
  layoutGrid,
  layoutList,
  sidebar,
  maximize,
  minimize,
  expand,
  externalLink,
  table,
  columns,
  collapse,
  rows,
  window,
  file,
  folder,
  fileText,
  archive,
  filePlus,
  folderPlus,
  folderOpen,
  newspaper,
  fileMinus,
  fileX,
  folderMinus,
  fileSearch,
  fileCheck,
  fileCode,
  fileVideo,
  fileImage,
  filePdf,
  folderCheck,
  fileExcel,
  fileWord,
  folderUser,
  folderX,
  list,
  italic,
  underline,
  bold,
  alignLeft,
  alignCenter,
  alignRight,
  strikethrough,
  quote,
  textAlignJustify,
  listOrdered,
  listCheck,
  asterisk,
  superscript,
  subscript,
  text,
  heading,
  braces,
  textWrap,
  borderBottom,
  borderLeft,
  borderTop,
  borderRight,
  divide,
  paragraph,
  editOff,
  mathFunction,
  signature,
  borderAll,
  funnelX,
  infinity,
  hash,
  equal,
  alignVerticalCenter,
  alignHorizontalCenter,
  borderStyle,
  markdown,
  alignBottom,
  alignTop,
  borderNone,
  cursorText,
  h,
  language,
  omega,
  plusMinus,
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
  square,
  circle,
  layers,
  hexagon,
  triangle,
  pen,
  contrast,
  pentagon,
  paintBucket,
  cube,
  eraser,
  octagon,
  paintRoller,
  opacity,
  rectangle,
  resize,
  lasso,
  user,
  users,
  userRound,
  login,
  logout,
  userCheck,
  idCard,
  userMinus,
  userSettings,
  faceNeutral,
  userX,
  userShield,
  personExclamation,
  personHeart,
  personOff,
  userLock,
  person,
  pointer,
  userStar,
  mail,
  chat,
  send,
  paperclip,
  messageSquarePlus,
  bellOff,
  at,
  inbox,
  envelopeOpen,
  reply,
  forum,
  rss,
  phoneOff,
  forward,
  replyAll,
  voicemail,
  chatOff,
  mailCheck,
  chatDots,
  addressBook,
  phoneX,
  messageText,
  messageQuestion,
  userSearch,
  sticker,
  messageAlert,
  chatQuote,
  mailPlus,
  mailX,
  mailbox,
  messageCheck,
  phonePlus,
  video,
  image,
  camera,
  mic,
  volume,
  play,
  music,
  pause,
  volumeOff,
  skipForward,
  stop,
  skipBack,
  repeat,
  shuffle,
  volumeDown,
  videoOff,
  micOff,
  fastForward,
  rewind,
  radio,
  volumeMute,
  disc,
  eject,
  flashOff,
  cameraOff,
  record,
  pictureInPicture,
  imageAdd,
  aspectRatio,
  playlist,
  gif,
  hd,
  phone,
  wifi,
  battery,
  laptop,
  headphones,
  monitor,
  printer,
  tv,
  tablet,
  headset,
  keyboard,
  wifiOff,
  bluetooth,
  plug,
  qrCode,
  usb,
  watch,
  mouse,
  router,
  cast,
  hardDrive,
  speaker,
  batteryLow,
  bluetoothOff,
  airplay,
  memory,
  satellite,
  simCard,
  keyboardOff,
  phoneIncoming,
  phoneOutgoing,
  solarPanel,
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
  terminal,
  code,
  database,
  server,
  gitBranch,
  bug,
  mousePointer,
  gitCommit,
  gitMerge,
  gitPullRequest,
  cloudCheck,
  databaseSearch,
  command,
  databaseCheck,
  databaseSettings,
  gitFork,
  squareOff,
  lock,
  eye,
  key,
  fingerprint,
  shield,
  shieldAlert,
  shieldCheck,
  scanEye,
  lockKeyhole,
  fileLock,
  badgeCheck,
  lockOpen,
  shieldX,
  shieldLock,
  calendar,
  clock,
  history,
  timer,
  calendarX,
  calendarClock,
  calendarMinus,
  bag,
  cart,
  discount,
  gift,
  store,
  piggyBank,
  creditCard,
  tag,
  cash,
  currencyDollar,
  wallet,
  bank,
  receipt,
  diamond,
  barcode,
  backpack,
  basket,
  coins,
  shirt,
  currencyRupee,
  shoppingCartMinus,
  chartBar,
  chartLine,
  chartPie,
  trendingUp,
  trendingDown,
  briefcase,
  presentation,
  target,
  handshake,
  activity,
  sitemap,
  copyright,
  chartArea,
  timeline,
  trademark,
  location,
  globe,
  navigation,
  map,
  compass,
  gps,
  crosshair,
  mapPinPlus,
  radar,
  planet,
  church,
  mosque,
  run,
  car,
  plane,
  train,
  bus,
  truck,
  bike,
  ship,
  ticket,
  elevator,
  sailboat,
  road,
  drone,
  scooter,
  stairs,
  helicopter,
  gauge,
  building,
  tent,
  homePlus,
  desk,
  homeHeart,
  lamp,
  cloud,
  umbrella,
  sun,
  moon,
  bolt,
  cloudSun,
  cloudRain,
  cloudSnow,
  cloudLightning,
  wind,
  thermometer,
  snowflake,
  cloudOff,
  tornado,
  rainbow,
  droplet,
  flame,
  leaf,
  treePine,
  mountain,
  tree,
  recycle,
  fish,
  paw,
  feather,
  flower,
  cat,
  clover,
  flask,
  pill,
  hospital,
  stethoscope,
  firstAidKit,
  syringe,
  dna,
  virus,
  heartPlus,
  luggage,
  thumbsUp,
  thumbsDown,
  flag,
  pin,
  sparkles,
  crown,
  rocket,
  anchor,
  award,
  wrench,
  box,
  tools,
  bed,
  binoculars,
  hammer,
  gavel,
  doorOpen,
  balloon,
  fireExtinguisher,
  cross,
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
  magnet,
  atom,
  smile,
  frown,
  trophy,
  gamepad,
  dice,
  puzzle,
  medal,
  skull,
  basketball,
  football,
  bomb,
  baseball,
  ghost,
  tennisBall,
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
  cookie,
  egg,
  hamburger,
  iceCream,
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
