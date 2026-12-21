import type { IconDoc, IconGroup } from '../types.ts';
import { abacus } from './abacus.ts';
import { accessibility } from './accessibility.ts';
import { activity } from './activity.ts';
import { addInCircle } from './add-in-circle.ts';
import { addInSquare } from './add-in-square.ts';
import { addressBook } from './address-book.ts';
import { admission } from './admission.ts';
import { agreement } from './agreement.ts';
import { airplay } from './airplay.ts';
import { alarm } from './alarm.ts';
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
import { aperture } from './aperture.ts';
import { apple } from './apple.ts';
import { appleCore } from './apple-core.ts';
import { approvalMark } from './approval-mark.ts';
import { approvedUser } from './approved-user.ts';
import { apps } from './apps.ts';
import { archive } from './archive.ts';
import { areaPlot } from './area-plot.ts';
import { arithmetic } from './arithmetic.ts';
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
import { attachedFile } from './attached-file.ts';
import { attachment } from './attachment.ts';
import { award } from './award.ts';
import { backInCircle } from './back-in-circle.ts';
import { backpack } from './backpack.ts';
import { backspace } from './backspace.ts';
import { badgeCheck } from './badge-check.ts';
import { bag } from './bag.ts';
import { baggageBelt } from './baggage-belt.ts';
import { balloon } from './balloon.ts';
import { ban } from './ban.ts';
import { bank } from './bank.ts';
import { barChartTile } from './bar-chart-tile.ts';
import { barcode } from './barcode.ts';
import { baseball } from './baseball.ts';
import { basket } from './basket.ts';
import { basketball } from './basketball.ts';
import { battery } from './battery.ts';
import { batteryCharging } from './battery-charging.ts';
import { batteryLow } from './battery-low.ts';
import { bed } from './bed.ts';
import { bell } from './bell.ts';
import { bellOff } from './bell-off.ts';
import { bellRing } from './bell-ring.ts';
import { bezierHandle } from './bezier-handle.ts';
import { bike } from './bike.ts';
import { bin } from './bin.ts';
import { binary } from './binary.ts';
import { binaryCircle } from './binary-circle.ts';
import { binaryFile } from './binary-file.ts';
import { binoculars } from './binoculars.ts';
import { bittenApple } from './bitten-apple.ts';
import { blocks } from './blocks.ts';
import { bluetooth } from './bluetooth.ts';
import { bluetoothOff } from './bluetooth-off.ts';
import { boat } from './boat.ts';
import { bold } from './bold.ts';
import { bolt } from './bolt.ts';
import { bomb } from './bomb.ts';
import { book } from './book.ts';
import { bookOpen } from './book-open.ts';
import { bookRibbon } from './book-ribbon.ts';
import { bookmark } from './bookmark.ts';
import { bookmarkCheck } from './bookmark-check.ts';
import { bookmarkPlus } from './bookmark-plus.ts';
import { bookshelf } from './bookshelf.ts';
import { borderAll } from './border-all.ts';
import { borderBottom } from './border-bottom.ts';
import { borderLeft } from './border-left.ts';
import { borderNone } from './border-none.ts';
import { borderRight } from './border-right.ts';
import { borderStyle } from './border-style.ts';
import { borderTop } from './border-top.ts';
import { bot } from './bot.ts';
import { bottle } from './bottle.ts';
import { box } from './box.ts';
import { braces } from './braces.ts';
import { brain } from './brain.ts';
import { breeze } from './breeze.ts';
import { brick } from './brick.ts';
import { briefcase } from './briefcase.ts';
import { brokenShield } from './broken-shield.ts';
import { brush } from './brush.ts';
import { brushstroke } from './brushstroke.ts';
import { bug } from './bug.ts';
import { building } from './building.ts';
import { buildings } from './buildings.ts';
import { bullseye } from './bullseye.ts';
import { bus } from './bus.ts';
import { busFront } from './bus-front.ts';
import { cake } from './cake.ts';
import { cakeSlice } from './cake-slice.ts';
import { calculator } from './calculator.ts';
import { calendar } from './calendar.ts';
import { calendarCheck } from './calendar-check.ts';
import { calendarClock } from './calendar-clock.ts';
import { calendarMinus } from './calendar-minus.ts';
import { calendarPlus } from './calendar-plus.ts';
import { calendarX } from './calendar-x.ts';
import { callInCircle } from './call-in-circle.ts';
import { camera } from './camera.ts';
import { cameraOff } from './camera-off.ts';
import { campus } from './campus.ts';
import { capToss } from './cap-toss.ts';
import { car } from './car.ts';
import { caretDown } from './caret-down.ts';
import { caretLeft } from './caret-left.ts';
import { caretRight } from './caret-right.ts';
import { caretUp } from './caret-up.ts';
import { cart } from './cart.ts';
import { cartPlus } from './cart-plus.ts';
import { cash } from './cash.ts';
import { cast } from './cast.ts';
import { cat } from './cat.ts';
import { ceilingLamp } from './ceiling-lamp.ts';
import { chain } from './chain.ts';
import { chartArea } from './chart-area.ts';
import { chartBar } from './chart-bar.ts';
import { chartLine } from './chart-line.ts';
import { chartPie } from './chart-pie.ts';
import { chat } from './chat.ts';
import { chatDots } from './chat-dots.ts';
import { chatOff } from './chat-off.ts';
import { chatQuote } from './chat-quote.ts';
import { check } from './check.ts';
import { checkCircle } from './check-circle.ts';
import { checkbox } from './checkbox.ts';
import { checklist } from './checklist.ts';
import { checks } from './checks.ts';
import { chef } from './chef.ts';
import { chefBadge } from './chef-badge.ts';
import { chefHat } from './chef-hat.ts';
import { chevronDoubleDown } from './chevron-double-down.ts';
import { chevronDoubleLeft } from './chevron-double-left.ts';
import { chevronDoubleRight } from './chevron-double-right.ts';
import { chevronDoubleUp } from './chevron-double-up.ts';
import { chevronDown } from './chevron-down.ts';
import { chevronLeft } from './chevron-left.ts';
import { chevronRight } from './chevron-right.ts';
import { chevronUp } from './chevron-up.ts';
import { chipCard } from './chip-card.ts';
import { chipPins } from './chip-pins.ts';
import { church } from './church.ts';
import { circle } from './circle.ts';
import { circuitBoard } from './circuit-board.ts';
import { circuitTraces } from './circuit-traces.ts';
import { clipboard } from './clipboard.ts';
import { clock } from './clock.ts';
import { closeCircle } from './close-circle.ts';
import { cloud } from './cloud.ts';
import { cloudCheck } from './cloud-check.ts';
import { cloudDownload } from './cloud-download.ts';
import { cloudLightning } from './cloud-lightning.ts';
import { cloudOff } from './cloud-off.ts';
import { cloudRain } from './cloud-rain.ts';
import { cloudSnow } from './cloud-snow.ts';
import { cloudSun } from './cloud-sun.ts';
import { cloudUpload } from './cloud-upload.ts';
import { clouds } from './clouds.ts';
import { clover } from './clover.ts';
import { code } from './code.ts';
import { coffee } from './coffee.ts';
import { coffeeBean } from './coffee-bean.ts';
import { cogwheel } from './cogwheel.ts';
import { coins } from './coins.ts';
import { collapse } from './collapse.ts';
import { colourMix } from './colour-mix.ts';
import { columns } from './columns.ts';
import { command } from './command.ts';
import { compactMenu } from './compact-menu.ts';
import { compactUmbrella } from './compact-umbrella.ts';
import { compass } from './compass.ts';
import { conciergeBell } from './concierge-bell.ts';
import { contrast } from './contrast.ts';
import { conversation } from './conversation.ts';
import { cookie } from './cookie.ts';
import { copy } from './copy.ts';
import { copyToClipboard } from './copy-to-clipboard.ts';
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
import { crosshairs } from './crosshairs.ts';
import { crown } from './crown.ts';
import { crownBadge } from './crown-badge.ts';
import { crying } from './crying.ts';
import { cube } from './cube.ts';
import { cupSoda } from './cup-soda.ts';
import { currencyDollar } from './currency-dollar.ts';
import { currencyRupee } from './currency-rupee.ts';
import { cursorText } from './cursor-text.ts';
import { cutlery } from './cutlery.ts';
import { cyclist } from './cyclist.ts';
import { dashboardBlocks } from './dashboard-blocks.ts';
import { dashboardWindow } from './dashboard-window.ts';
import { dataPoints } from './data-points.ts';
import { database } from './database.ts';
import { databaseCheck } from './database-check.ts';
import { databaseSearch } from './database-search.ts';
import { databaseSettings } from './database-settings.ts';
import { decision } from './decision.ts';
import { deleteForever } from './delete-forever.ts';
import { desk } from './desk.ts';
import { deskGlobe } from './desk-globe.ts';
import { diamond } from './diamond.ts';
import { dice } from './dice.ts';
import { disc } from './disc.ts';
import { discord } from './discord.ts';
import { discount } from './discount.ts';
import { discountCircle } from './discount-circle.ts';
import { dislike } from './dislike.ts';
import { dislikeTile } from './dislike-tile.ts';
import { divide } from './divide.ts';
import { dna } from './dna.ts';
import { document } from './document.ts';
import { donut } from './donut.ts';
import { doorOpen } from './door-open.ts';
import { doubleBolt } from './double-bolt.ts';
import { doubleDecker } from './double-decker.ts';
import { doubleHeart } from './double-heart.ts';
import { download } from './download.ts';
import { droid } from './droid.ts';
import { drone } from './drone.ts';
import { droplet } from './droplet.ts';
import { dropper } from './dropper.ts';
import { drops } from './drops.ts';
import { duplicateText } from './duplicate-text.ts';
import { easel } from './easel.ts';
import { edit } from './edit.ts';
import { editOff } from './edit-off.ts';
import { editSquare } from './edit-square.ts';
import { egg } from './egg.ts';
import { eject } from './eject.ts';
import { electricCloud } from './electric-cloud.ts';
import { elevator } from './elevator.ts';
import { ellipsisVertical } from './ellipsis-vertical.ts';
import { envelopeOpen } from './envelope-open.ts';
import { envelopeWithLetter } from './envelope-with-letter.ts';
import { equal } from './equal.ts';
import { eraser } from './eraser.ts';
import { exclamation } from './exclamation.ts';
import { exitCircle } from './exit-circle.ts';
import { expand } from './expand.ts';
import { expandVertically } from './expand-vertically.ts';
import { expandWindow } from './expand-window.ts';
import { exportFile } from './export-file.ts';
import { externalLink } from './external-link.ts';
import { eye } from './eye.ts';
import { eyeClosed } from './eye-closed.ts';
import { eyeOff } from './eye-off.ts';
import { eyeOnPhone } from './eye-on-phone.ts';
import { faceId } from './face-id.ts';
import { faceInCircle } from './face-in-circle.ts';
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
import { film } from './film.ts';
import { filter } from './filter.ts';
import { filterLines } from './filter-lines.ts';
import { filterSliders } from './filter-sliders.ts';
import { fingerprint } from './fingerprint.ts';
import { fingerprintCheck } from './fingerprint-check.ts';
import { fire } from './fire.ts';
import { fireExtinguisher } from './fire-extinguisher.ts';
import { firstAidKit } from './first-aid-kit.ts';
import { fish } from './fish.ts';
import { flag } from './flag.ts';
import { flame } from './flame.ts';
import { flashOff } from './flash-off.ts';
import { flask } from './flask.ts';
import { flower } from './flower.ts';
import { flyingPages } from './flying-pages.ts';
import { folder } from './folder.ts';
import { folderCheck } from './folder-check.ts';
import { folderMinus } from './folder-minus.ts';
import { folderOpen } from './folder-open.ts';
import { folderPlus } from './folder-plus.ts';
import { folderUser } from './folder-user.ts';
import { folderX } from './folder-x.ts';
import { football } from './football.ts';
import { forest } from './forest.ts';
import { fork } from './fork.ts';
import { forum } from './forum.ts';
import { forward } from './forward.ts';
import { forwardInCircle } from './forward-in-circle.ts';
import { frameImage } from './frame-image.ts';
import { frown } from './frown.ts';
import { fullScreen } from './full-screen.ts';
import { mathFunction } from './function.ts';
import { funnelX } from './funnel-x.ts';
import { gamepad } from './gamepad.ts';
import { gauge } from './gauge.ts';
import { gavel } from './gavel.ts';
import { ghost } from './ghost.ts';
import { gif } from './gif.ts';
import { gift } from './gift.ts';
import { giftBow } from './gift-bow.ts';
import { giftCard } from './gift-card.ts';
import { gitBranch } from './git-branch.ts';
import { gitCommit } from './git-commit.ts';
import { gitFork } from './git-fork.ts';
import { gitMerge } from './git-merge.ts';
import { gitPullRequest } from './git-pull-request.ts';
import { github } from './github.ts';
import { gitlab } from './gitlab.ts';
import { glasses } from './glasses.ts';
import { globe } from './globe.ts';
import { gps } from './gps.ts';
import { graduate } from './graduate.ts';
import { graduationCap } from './graduation-cap.ts';
import { gridWindow } from './grid-window.ts';
import { grin } from './grin.ts';
import { gripHorizontal } from './grip-horizontal.ts';
import { gripVertical } from './grip-vertical.ts';
import { growthChart } from './growth-chart.ts';
import { h } from './h.ts';
import { hamburger } from './hamburger.ts';
import { hammer } from './hammer.ts';
import { handcart } from './handcart.ts';
import { handheldMic } from './handheld-mic.ts';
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
import { heartPulse } from './heart-pulse.ts';
import { helicopter } from './helicopter.ts';
import { hexagon } from './hexagon.ts';
import { hierarchy } from './hierarchy.ts';
import { history } from './history.ts';
import { holidayTree } from './holiday-tree.ts';
import { home } from './home.ts';
import { homeHeart } from './home-heart.ts';
import { homePlus } from './home-plus.ts';
import { hook } from './hook.ts';
import { horizontalBars } from './horizontal-bars.ts';
import { horizontalLink } from './horizontal-link.ts';
import { hospital } from './hospital.ts';
import { hotspot } from './hotspot.ts';
import { hourglass } from './hourglass.ts';
import { iceCream } from './ice-cream.ts';
import { icedDrink } from './iced-drink.ts';
import { idCard } from './id-card.ts';
import { idea } from './idea.ts';
import { image } from './image.ts';
import { imageAdd } from './image-add.ts';
import { images } from './images.ts';
import { impactDrop } from './impact-drop.ts';
import { inbox } from './inbox.ts';
import { infinity } from './infinity.ts';
import { info } from './info.ts';
import { instagram } from './instagram.ts';
import { instantCamera } from './instant-camera.ts';
import { irisScan } from './iris-scan.ts';
import { italic } from './italic.ts';
import { key } from './key.ts';
import { keyRing } from './key-ring.ts';
import { keyboard } from './keyboard.ts';
import { keyboardOff } from './keyboard-off.ts';
import { keyholeCircle } from './keyhole-circle.ts';
import { lamp } from './lamp.ts';
import { landing } from './landing.ts';
import { language } from './language.ts';
import { laptop } from './laptop.ts';
import { lasso } from './lasso.ts';
import { launch } from './launch.ts';
import { launchBrowser } from './launch-browser.ts';
import { layeredSandwich } from './layered-sandwich.ts';
import { layers } from './layers.ts';
import { layoutDashboard } from './layout-dashboard.ts';
import { layoutGrid } from './layout-grid.ts';
import { layoutList } from './layout-list.ts';
import { leaf } from './leaf.ts';
import { leetcode } from './leetcode.ts';
import { leftFromDot } from './left-from-dot.ts';
import { library } from './library.ts';
import { lightbulb } from './lightbulb.ts';
import { lightningCircle } from './lightning-circle.ts';
import { like } from './like.ts';
import { likeInCircle } from './like-in-circle.ts';
import { link } from './link.ts';
import { linkOff } from './link-off.ts';
import { linkedin } from './linkedin.ts';
import { list } from './list.ts';
import { listCard } from './list-card.ts';
import { listCheck } from './list-check.ts';
import { listOrdered } from './list-ordered.ts';
import { listRows } from './list-rows.ts';
import { loader } from './loader.ts';
import { location } from './location.ts';
import { lock } from './lock.ts';
import { lockKeyhole } from './lock-keyhole.ts';
import { lockOpen } from './lock-open.ts';
import { lockedFiles } from './locked-files.ts';
import { login } from './login.ts';
import { logout } from './logout.ts';
import { luggage } from './luggage.ts';
import { magicStick } from './magic-stick.ts';
import { magiciansHat } from './magicians-hat.ts';
import { magnet } from './magnet.ts';
import { mail } from './mail.ts';
import { mailCheck } from './mail-check.ts';
import { mailPlus } from './mail-plus.ts';
import { mailX } from './mail-x.ts';
import { mailbox } from './mailbox.ts';
import { map } from './map.ts';
import { mapMarker } from './map-marker.ts';
import { mapPinPlus } from './map-pin-plus.ts';
import { mapleLeaf } from './maple-leaf.ts';
import { markdown } from './markdown.ts';
import { match } from './match.ts';
import { maximize } from './maximize.ts';
import { measure } from './measure.ts';
import { medal } from './medal.ts';
import { megaphone } from './megaphone.ts';
import { memory } from './memory.ts';
import { menu } from './menu.ts';
import { mergeFlow } from './merge-flow.ts';
import { mesh } from './mesh.ts';
import { messageAlert } from './message-alert.ts';
import { messageCheck } from './message-check.ts';
import { messageQuestion } from './message-question.ts';
import { messageSquarePlus } from './message-square-plus.ts';
import { messageText } from './message-text.ts';
import { meta } from './meta.ts';
import { mic } from './mic.ts';
import { micOff } from './mic-off.ts';
import { microscope } from './microscope.ts';
import { miniPlayer } from './mini-player.ts';
import { minimize } from './minimize.ts';
import { minus } from './minus.ts';
import { minusInCircle } from './minus-in-circle.ts';
import { minusInSquare } from './minus-in-square.ts';
import { mobile } from './mobile.ts';
import { monitor } from './monitor.ts';
import { moon } from './moon.ts';
import { moonAndStar } from './moon-and-star.ts';
import { more } from './more.ts';
import { moreInCircle } from './more-in-circle.ts';
import { moreInSquare } from './more-in-square.ts';
import { mosaic } from './mosaic.ts';
import { mosque } from './mosque.ts';
import { mountain } from './mountain.ts';
import { mouse } from './mouse.ts';
import { mousePointer } from './mouse-pointer.ts';
import { move } from './move.ts';
import { movie } from './movie.ts';
import { music } from './music.ts';
import { navigation } from './navigation.ts';
import { navigationRail } from './navigation-rail.ts';
import { needle } from './needle.ts';
import { network } from './network.ts';
import { neuralNetwork } from './neural-network.ts';
import { newspaper } from './newspaper.ts';
import { nodes } from './nodes.ts';
import { notebook } from './notebook.ts';
import { notepad } from './notepad.ts';
import { octagon } from './octagon.ts';
import { omega } from './omega.ts';
import { opacity } from './opacity.ts';
import { openFiles } from './open-files.ts';
import { openInWindow } from './open-in-window.ts';
import { openNotebook } from './open-notebook.ts';
import { orbit } from './orbit.ts';
import { orbitingPlanet } from './orbiting-planet.ts';
import { overlap } from './overlap.ts';
import { parcel } from './package.ts';
import { padlock } from './padlock.ts';
import { paintBucket } from './paint-bucket.ts';
import { paintCan } from './paint-can.ts';
import { paintRoller } from './paint-roller.ts';
import { paintTray } from './paint-tray.ts';
import { paintbrush } from './paintbrush.ts';
import { palette } from './palette.ts';
import { paperDart } from './paper-dart.ts';
import { paperclip } from './paperclip.ts';
import { paragraph } from './paragraph.ts';
import { parasol } from './parasol.ts';
import { partlyCloudy } from './partly-cloudy.ts';
import { partnership } from './partnership.ts';
import { passcode } from './passcode.ts';
import { passwordKey } from './password-key.ts';
import { pause } from './pause.ts';
import { paw } from './paw.ts';
import { pen } from './pen.ts';
import { penNib } from './pen-nib.ts';
import { penTool } from './pen-tool.ts';
import { pencil } from './pencil.ts';
import { pencilCup } from './pencil-cup.ts';
import { pennant } from './pennant.ts';
import { pentagon } from './pentagon.ts';
import { person } from './person.ts';
import { personExclamation } from './person-exclamation.ts';
import { personHeart } from './person-heart.ts';
import { personOff } from './person-off.ts';
import { petriDish } from './petri-dish.ts';
import { phone } from './phone.ts';
import { phoneIncoming } from './phone-incoming.ts';
import { phoneOff } from './phone-off.ts';
import { phoneOutgoing } from './phone-outgoing.ts';
import { phonePlus } from './phone-plus.ts';
import { phoneX } from './phone-x.ts';
import { photo } from './photo.ts';
import { pictureInPicture } from './picture-in-picture.ts';
import { pieSegments } from './pie-segments.ts';
import { piggyBank } from './piggy-bank.ts';
import { pill } from './pill.ts';
import { pin } from './pin.ts';
import { pinOff } from './pin-off.ts';
import { pinOnGround } from './pin-on-ground.ts';
import { pinnedNote } from './pinned-note.ts';
import { pinterest } from './pinterest.ts';
import { pipette } from './pipette.ts';
import { pizza } from './pizza.ts';
import { pizzaBox } from './pizza-box.ts';
import { pizzaPie } from './pizza-pie.ts';
import { placeSetting } from './place-setting.ts';
import { plane } from './plane.ts';
import { planet } from './planet.ts';
import { play } from './play.ts';
import { playPause } from './play-pause.ts';
import { playSquare } from './play-square.ts';
import { playlist } from './playlist.ts';
import { plug } from './plug.ts';
import { plus } from './plus.ts';
import { plusMinus } from './plus-minus.ts';
import { pointer } from './pointer.ts';
import { portfolio } from './portfolio.ts';
import { power } from './power.ts';
import { presentation } from './presentation.ts';
import { presenter } from './presenter.ts';
import { printer } from './printer.ts';
import { processor } from './processor.ts';
import { profileCard } from './profile-card.ts';
import { profileCircle } from './profile-circle.ts';
import { protectedDocument } from './protected-document.ts';
import { publicLibrary } from './public-library.ts';
import { puzzle } from './puzzle.ts';
import { qrCode } from './qr-code.ts';
import { quarteredShield } from './quartered-shield.ts';
import { questionMark } from './question-mark.ts';
import { quote } from './quote.ts';
import { radar } from './radar.ts';
import { radio } from './radio.ts';
import { railway } from './railway.ts';
import { rainbow } from './rainbow.ts';
import { raindrop } from './raindrop.ts';
import { reading } from './reading.ts';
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
import { rightFromDot } from './right-from-dot.ts';
import { road } from './road.ts';
import { robot } from './robot.ts';
import { rocket } from './rocket.ts';
import { roller } from './roller.ts';
import { rollingDecline } from './rolling-decline.ts';
import { rotateCrop } from './rotate-crop.ts';
import { rotateLeft } from './rotate-left.ts';
import { rotateRight } from './rotate-right.ts';
import { roundBrush } from './round-brush.ts';
import { roundWindow } from './round-window.ts';
import { route } from './route.ts';
import { router } from './router.ts';
import { rows } from './rows.ts';
import { rss } from './rss.ts';
import { ruler } from './ruler.ts';
import { run } from './run.ts';
import { sailboat } from './sailboat.ts';
import { sailing } from './sailing.ts';
import { salad } from './salad.ts';
import { saladPlate } from './salad-plate.ts';
import { saleTag } from './sale-tag.ts';
import { sampleColour } from './sample-colour.ts';
import { sandwich } from './sandwich.ts';
import { satchel } from './satchel.ts';
import { satellite } from './satellite.ts';
import { save } from './save.ts';
import { saveToDevice } from './save-to-device.ts';
import { scale } from './scale.ts';
import { scan } from './scan.ts';
import { scanEye } from './scan-eye.ts';
import { scanFace } from './scan-face.ts';
import { scanFingerprint } from './scan-fingerprint.ts';
import { school } from './school.ts';
import { scissors } from './scissors.ts';
import { scooter } from './scooter.ts';
import { scope } from './scope.ts';
import { scroll } from './scroll.ts';
import { search } from './search.ts';
import { searchList } from './search-list.ts';
import { seedling } from './seedling.ts';
import { selector } from './selector.ts';
import { send } from './send.ts';
import { sendInCircle } from './send-in-circle.ts';
import { sendLink } from './send-link.ts';
import { server } from './server.ts';
import { setSquare } from './set-square.ts';
import { settings } from './settings.ts';
import { shadow } from './shadow.ts';
import { shapeCollection } from './shape-collection.ts';
import { shapes } from './shapes.ts';
import { share } from './share.ts';
import { shareTray } from './share-tray.ts';
import { sharpenedPencil } from './sharpened-pencil.ts';
import { shield } from './shield.ts';
import { shieldAlert } from './shield-alert.ts';
import { shieldCheck } from './shield-check.ts';
import { shieldLock } from './shield-lock.ts';
import { shieldOff } from './shield-off.ts';
import { shieldPlus } from './shield-plus.ts';
import { shieldWarning } from './shield-warning.ts';
import { shieldX } from './shield-x.ts';
import { ship } from './ship.ts';
import { shirt } from './shirt.ts';
import { shootingStar } from './shooting-star.ts';
import { shoppingCartMinus } from './shopping-cart-minus.ts';
import { showers } from './showers.ts';
import { shuffle } from './shuffle.ts';
import { sidePanel } from './side-panel.ts';
import { sidebar } from './sidebar.ts';
import { signForm } from './sign-form.ts';
import { signal } from './signal.ts';
import { signature } from './signature.ts';
import { simCard } from './sim-card.ts';
import { sitemap } from './sitemap.ts';
import { skipBack } from './skip-back.ts';
import { skipForward } from './skip-forward.ts';
import { skull } from './skull.ts';
import { slack } from './slack.ts';
import { slash } from './slash.ts';
import { sleep } from './sleep.ts';
import { sliders } from './sliders.ts';
import { smallWindow } from './small-window.ts';
import { smile } from './smile.ts';
import { smoothie } from './smoothie.ts';
import { snowCrystal } from './snow-crystal.ts';
import { snowShowers } from './snow-showers.ts';
import { snowflake } from './snowflake.ts';
import { solarPanel } from './solar-panel.ts';
import { sparkles } from './sparkles.ts';
import { speaker } from './speaker.ts';
import { spotify } from './spotify.ts';
import { square } from './square.ts';
import { squareOff } from './square-off.ts';
import { stack } from './stack.ts';
import { stackOfBooks } from './stack-of-books.ts';
import { stackoverflow } from './stackoverflow.ts';
import { staggeredMenu } from './staggered-menu.ts';
import { stairs } from './stairs.ts';
import { star } from './star.ts';
import { starHalf } from './star-half.ts';
import { starShield } from './star-shield.ts';
import { steamTrain } from './steam-train.ts';
import { stethoscope } from './stethoscope.ts';
import { sticker } from './sticker.ts';
import { stop } from './stop.ts';
import { store } from './store.ts';
import { storybook } from './storybook.ts';
import { strikethrough } from './strikethrough.ts';
import { studioMic } from './studio-mic.ts';
import { sub } from './sub.ts';
import { subscript } from './subscript.ts';
import { suitcase } from './suitcase.ts';
import { summitTrail } from './summit-trail.ts';
import { sun } from './sun.ts';
import { sunAndCloud } from './sun-and-cloud.ts';
import { sunBehindClouds } from './sun-behind-clouds.ts';
import { sunglasses } from './sunglasses.ts';
import { sunrise } from './sunrise.ts';
import { sunsetPeaks } from './sunset-peaks.ts';
import { superscript } from './superscript.ts';
import { swivelMicroscope } from './swivel-microscope.ts';
import { sync } from './sync.ts';
import { syringe } from './syringe.ts';
import { table } from './table.ts';
import { tablet } from './tablet.ts';
import { tag } from './tag.ts';
import { takeawayCup } from './takeaway-cup.ts';
import { takeoff } from './takeoff.ts';
import { target } from './target.ts';
import { taxi } from './taxi.ts';
import { team } from './team.ts';
import { tennisBall } from './tennis-ball.ts';
import { tent } from './tent.ts';
import { terminal } from './terminal.ts';
import { text } from './text.ts';
import { textAlignJustify } from './text-align-justify.ts';
import { textBubble } from './text-bubble.ts';
import { textWrap } from './text-wrap.ts';
import { thermometer } from './thermometer.ts';
import { thinking } from './thinking.ts';
import { thumbsDown } from './thumbs-down.ts';
import { thumbsUp } from './thumbs-up.ts';
import { thumbtack } from './thumbtack.ts';
import { thundercloud } from './thundercloud.ts';
import { ticket } from './ticket.ts';
import { ticketStub } from './ticket-stub.ts';
import { tiktok } from './tiktok.ts';
import { timeline } from './timeline.ts';
import { timer } from './timer.ts';
import { toast } from './toast.ts';
import { toggleLeft } from './toggle-left.ts';
import { toggleRight } from './toggle-right.ts';
import { tools } from './tools.ts';
import { tornado } from './tornado.ts';
import { tower } from './tower.ts';
import { trademark } from './trademark.ts';
import { train } from './train.ts';
import { translate } from './translate.ts';
import { trash } from './trash.ts';
import { tree } from './tree.ts';
import { treePine } from './tree-pine.ts';
import { trendingDown } from './trending-down.ts';
import { trendingUp } from './trending-up.ts';
import { triangle } from './triangle.ts';
import { trio } from './trio.ts';
import { trophy } from './trophy.ts';
import { truck } from './truck.ts';
import { tv } from './tv.ts';
import { twinkle } from './twinkle.ts';
import { twinkles } from './twinkles.ts';
import { twitterX } from './twitter-x.ts';
import { umbrella } from './umbrella.ts';
import { underline } from './underline.ts';
import { undo } from './undo.ts';
import { upFromDot } from './up-from-dot.ts';
import { upInCircle } from './up-in-circle.ts';
import { upload } from './upload.ts';
import { upwardSteps } from './upward-steps.ts';
import { usb } from './usb.ts';
import { user } from './user.ts';
import { userCheck } from './user-check.ts';
import { userLock } from './user-lock.ts';
import { userMinus } from './user-minus.ts';
import { userPlus } from './user-plus.ts';
import { userRound } from './user-round.ts';
import { userSearch } from './user-search.ts';
import { userSettings } from './user-settings.ts';
import { userShield } from './user-shield.ts';
import { userStar } from './user-star.ts';
import { userX } from './user-x.ts';
import { users } from './users.ts';
import { utensils } from './utensils.ts';
import { verificationSeal } from './verification-seal.ts';
import { verifiedId } from './verified-id.ts';
import { verifiedProfile } from './verified-profile.ts';
import { verticalBattery } from './vertical-battery.ts';
import { video } from './video.ts';
import { videoOff } from './video-off.ts';
import { virus } from './virus.ts';
import { voicemail } from './voicemail.ts';
import { volume } from './volume.ts';
import { volumeDown } from './volume-down.ts';
import { volumeLevels } from './volume-levels.ts';
import { volumeMute } from './volume-mute.ts';
import { volumeOff } from './volume-off.ts';
import { wallet } from './wallet.ts';
import { wandSparkles } from './wand-sparkles.ts';
import { warning } from './warning.ts';
import { watch } from './watch.ts';
import { waterRipple } from './water-ripple.ts';
import { wavingFlag } from './waving-flag.ts';
import { webhook } from './webhook.ts';
import { weddingCake } from './wedding-cake.ts';
import { weight } from './weight.ts';
import { whatsapp } from './whatsapp.ts';
import { wheel } from './wheel.ts';
import { wifi } from './wifi.ts';
import { wifiOff } from './wifi-off.ts';
import { wind } from './wind.ts';
import { window } from './window.ts';
import { windowHouse } from './window-house.ts';
import { windsock } from './windsock.ts';
import { wine } from './wine.ts';
import { workflow } from './workflow.ts';
import { worried } from './worried.ts';
import { wrench } from './wrench.ts';
import { x } from './x.ts';
import { youtube } from './youtube.ts';
import { zoomIn } from './zoom-in.ts';
import { zoomOut } from './zoom-out.ts';
import { zoomOutwards } from './zoom-outwards.ts';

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
  staggeredMenu,
  compactMenu,
  home,
  windowHouse,
  roundWindow,
  search,
  zoomIn,
  searchList,
  settings,
  sliders,
  cogwheel,
  bell,
  conciergeBell,
  arrowLeft,
  backInCircle,
  leftFromDot,
  arrowRight,
  forwardInCircle,
  rightFromDot,
  arrowUp,
  upInCircle,
  upFromDot,
  chevronDown,
  chevronDoubleDown,
  more,
  moreInCircle,
  moreInSquare,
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
  addInCircle,
  addInSquare,
  minus,
  minusInCircle,
  minusInSquare,
  x,
  closeCircle,
  backspace,
  check,
  checkCircle,
  checks,
  edit,
  editSquare,
  penNib,
  trash,
  bin,
  deleteForever,
  copy,
  copyToClipboard,
  duplicateText,
  download,
  cloudDownload,
  saveToDevice,
  upload,
  cloudUpload,
  exportFile,
  share,
  shareTray,
  sendLink,
  refresh,
  sync,
  link,
  chain,
  horizontalLink,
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
  heartPulse,
  doubleHeart,
  star,
  twinkle,
  shootingStar,
  bookmark,
  bookmarkCheck,
  bookRibbon,
  filter,
  filterLines,
  filterSliders,
  loader,
  orbit,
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
  dashboardBlocks,
  dashboardWindow,
  layoutGrid,
  mosaic,
  gridWindow,
  layoutList,
  listRows,
  listCard,
  sidebar,
  navigationRail,
  sidePanel,
  maximize,
  fullScreen,
  zoomOutwards,
  minimize,
  smallWindow,
  miniPlayer,
  expand,
  expandVertically,
  expandWindow,
  externalLink,
  openInWindow,
  launchBrowser,
  table,
  columns,
  collapse,
  rows,
  window,
  file,
  document,
  folder,
  openFiles,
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
  colourMix,
  paintTray,
  paintbrush,
  brushstroke,
  roundBrush,
  pencil,
  sharpenedPencil,
  pencilCup,
  brush,
  roller,
  paintCan,
  wandSparkles,
  magicStick,
  magiciansHat,
  penTool,
  bezierHandle,
  ruler,
  measure,
  setSquare,
  crop,
  frameImage,
  rotateCrop,
  pipette,
  dropper,
  sampleColour,
  shapes,
  overlap,
  shapeCollection,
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
  profileCircle,
  userPlus,
  users,
  team,
  trio,
  userRound,
  profileCard,
  verifiedProfile,
  login,
  passwordKey,
  passcode,
  logout,
  power,
  exitCircle,
  userCheck,
  approvedUser,
  verifiedId,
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
  envelopeWithLetter,
  chat,
  textBubble,
  conversation,
  send,
  paperDart,
  sendInCircle,
  paperclip,
  attachment,
  attachedFile,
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
  movie,
  film,
  image,
  images,
  photo,
  camera,
  instantCamera,
  aperture,
  mic,
  handheldMic,
  studioMic,
  volume,
  megaphone,
  volumeLevels,
  play,
  playSquare,
  playPause,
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
  mobile,
  callInCircle,
  wifi,
  signal,
  hotspot,
  battery,
  verticalBattery,
  batteryCharging,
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
  robot,
  droid,
  brain,
  neuralNetwork,
  thinking,
  cpu,
  processor,
  chipPins,
  workflow,
  decision,
  mergeFlow,
  network,
  hierarchy,
  mesh,
  webhook,
  hook,
  nodes,
  blocks,
  brick,
  stack,
  binary,
  binaryCircle,
  binaryFile,
  circuitBoard,
  chipCard,
  circuitTraces,
  scanFace,
  faceId,
  faceInCircle,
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
  eyeOff,
  glasses,
  key,
  keyRing,
  fingerprint,
  fingerprintCheck,
  scanFingerprint,
  shield,
  quarteredShield,
  starShield,
  shieldAlert,
  shieldWarning,
  brokenShield,
  shieldCheck,
  verificationSeal,
  approvalMark,
  scanEye,
  irisScan,
  eyeOnPhone,
  lockKeyhole,
  padlock,
  keyholeCircle,
  fileLock,
  protectedDocument,
  lockedFiles,
  badgeCheck,
  lockOpen,
  shieldX,
  shieldLock,
  calendar,
  calendarCheck,
  calendarPlus,
  clock,
  alarm,
  hourglass,
  history,
  timer,
  calendarX,
  calendarClock,
  calendarMinus,
  bag,
  cart,
  cartPlus,
  handcart,
  discount,
  discountCircle,
  saleTag,
  gift,
  giftBow,
  giftCard,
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
  horizontalBars,
  barChartTile,
  chartLine,
  dataPoints,
  areaPlot,
  chartPie,
  pieSegments,
  donut,
  trendingUp,
  growthChart,
  upwardSteps,
  trendingDown,
  rollingDecline,
  impactDrop,
  briefcase,
  portfolio,
  satchel,
  presentation,
  easel,
  presenter,
  target,
  bullseye,
  scope,
  handshake,
  partnership,
  agreement,
  activity,
  sitemap,
  copyright,
  chartArea,
  timeline,
  trademark,
  location,
  crosshairs,
  pinOnGround,
  globe,
  deskGlobe,
  orbitingPlanet,
  navigation,
  needle,
  route,
  map,
  mapMarker,
  scroll,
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
  taxi,
  plane,
  takeoff,
  landing,
  train,
  steamTrain,
  railway,
  bus,
  doubleDecker,
  busFront,
  truck,
  bike,
  cyclist,
  wheel,
  ship,
  sailing,
  boat,
  ticket,
  admission,
  ticketStub,
  elevator,
  sailboat,
  road,
  drone,
  scooter,
  stairs,
  helicopter,
  gauge,
  building,
  buildings,
  tower,
  tent,
  homePlus,
  desk,
  homeHeart,
  lamp,
  cloud,
  partlyCloudy,
  clouds,
  umbrella,
  compactUmbrella,
  parasol,
  sun,
  sunrise,
  sunAndCloud,
  moon,
  moonAndStar,
  sleep,
  bolt,
  lightningCircle,
  doubleBolt,
  cloudSun,
  sunBehindClouds,
  cloudRain,
  raindrop,
  showers,
  cloudSnow,
  snowShowers,
  snowCrystal,
  cloudLightning,
  thundercloud,
  electricCloud,
  wind,
  breeze,
  windsock,
  thermometer,
  snowflake,
  cloudOff,
  tornado,
  rainbow,
  droplet,
  waterRipple,
  drops,
  flame,
  fire,
  match,
  leaf,
  seedling,
  mapleLeaf,
  treePine,
  forest,
  holidayTree,
  mountain,
  summitTrail,
  sunsetPeaks,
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
  suitcase,
  baggageBelt,
  thumbsUp,
  like,
  likeInCircle,
  thumbsDown,
  dislike,
  dislikeTile,
  flag,
  pennant,
  wavingFlag,
  pin,
  pinnedNote,
  thumbtack,
  sparkles,
  twinkles,
  crown,
  crownBadge,
  rocket,
  launch,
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
  stackOfBooks,
  storybook,
  bookOpen,
  flyingPages,
  reading,
  graduationCap,
  graduate,
  capToss,
  school,
  campus,
  library,
  bookshelf,
  publicLibrary,
  notebook,
  notepad,
  openNotebook,
  clipboard,
  checklist,
  signForm,
  lightbulb,
  idea,
  ceilingLamp,
  calculator,
  arithmetic,
  abacus,
  microscope,
  petriDish,
  swivelMicroscope,
  magnet,
  atom,
  smile,
  grin,
  sunglasses,
  frown,
  crying,
  worried,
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
  takeawayCup,
  coffeeBean,
  utensils,
  cutlery,
  placeSetting,
  chefHat,
  chef,
  chefBadge,
  pizza,
  pizzaPie,
  pizzaBox,
  sandwich,
  layeredSandwich,
  sub,
  cake,
  cakeSlice,
  weddingCake,
  apple,
  bittenApple,
  appleCore,
  wine,
  bottle,
  toast,
  cupSoda,
  smoothie,
  icedDrink,
  salad,
  saladPlate,
  fork,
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
