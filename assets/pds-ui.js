/* Protogen Builder UI layer: languages, guided tour, hidden "Open a ref" (modifier keys). */
(function () {
  "use strict";
  var LANGS = [
    ["en", "English"], ["de", "Deutsch"], ["es", "Español"], ["pt", "Português"],
    ["fr", "Français"], ["it", "Italiano"], ["ja", "日本語"], ["ru", "Русский"]
  ];
  var IDX = { de: 0, es: 1, pt: 2, fr: 3, it: 4, ja: 5 };
  // English -> [de, es, pt, fr, it, ja]
  var D = {
    "Draft kept on this device": ["Entwurf auf diesem Gerät gespeichert", "Borrador guardado en este dispositivo", "Rascunho salvo neste dispositivo", "Brouillon gardé sur cet appareil", "Bozza salvata su questo dispositivo", "下書きはこの端末に保存されます"],
    "How it works": ["So funktioniert's", "Cómo funciona", "Como funciona", "Mode d'emploi", "Come funziona", "使い方"],
    "Start over": ["Neu starten", "Empezar de nuevo", "Recomeçar", "Recommencer", "Ricomincia", "最初から"],
    "Tap again": ["Nochmal tippen", "Toca otra vez", "Toque de novo", "Touchez encore", "Tocca di nuovo", "もう一度タップ"],
    "to reset": ["zum Zurücksetzen", "para reiniciar", "para zerar", "pour réinitialiser", "per azzerare", "でリセット"],
    "Tap again to reset": ["Zum Zurücksetzen nochmal tippen", "Toca otra vez para reiniciar", "Toque de novo para zerar", "Touchez encore pour réinitialiser", "Tocca di nuovo per azzerare", "もう一度タップでリセット"],
    "/ Configurator": ["/ Konfigurator", "/ Configurador", "/ Configurador", "/ Configurateur", "/ Configuratore", "/ コンフィギュレーター"],
    "Fur & body": ["Fell & Körper", "Pelaje y cuerpo", "Pelagem e corpo", "Fourrure et corps", "Pelo e corpo", "毛並みとボディ"],
    "LED visor": ["LED-Visier", "Visor LED", "Visor LED", "Visière LED", "Visore LED", "LEDバイザー"],
    "Expressions": ["Ausdrücke", "Expresiones", "Expressões", "Expressions", "Espressioni", "表情"],
    "Accessories": ["Zubehör", "Accesorios", "Acessórios", "Accessoires", "Accessori", "アクセサリー"],
    "Chassis": ["Chassis", "Chasis", "Chassi", "Châssis", "Chassis", "シャーシ"],
    "Cheek logo": ["Wangenlogo", "Logo de mejilla", "Logo da bochecha", "Logo de joue", "Logo guancia", "ほっぺロゴ"],
    "Download your ref": ["Ref herunterladen", "Descarga tu ref", "Baixe sua ref", "Télécharger ta ref", "Scarica la tua ref", "リファレンスをダウンロード"],
    "Download your ref sheet": ["Ref-Sheet herunterladen", "Descarga tu hoja de referencia", "Baixe sua ficha de referência", "Télécharger ta fiche de référence", "Scarica il tuo reference sheet", "リファレンスシートをダウンロード"],
    "Head": ["Kopf", "Cabeza", "Cabeça", "Tête", "Testa", "頭"],
    "Paws": ["Pfoten", "Patas", "Patas", "Pattes", "Zampe", "手"],
    "Tail": ["Schweif", "Cola", "Cauda", "Queue", "Coda", "しっぽ"],
    "HEAD": ["KOPF", "CABEZA", "CABEÇA", "TÊTE", "TESTA", "頭"],
    "PAWS": ["PFOTEN", "PATAS", "PATAS", "PATTES", "ZAMPE", "手"],
    "TAIL": ["SCHWEIF", "COLA", "CAUDA", "QUEUE", "CODA", "しっぽ"],
    "Base colors": ["Grundfarben", "Colores base", "Cores base", "Couleurs de base", "Colori base", "ベースカラー"],
    "Draw markings": ["Muster malen", "Dibujar marcas", "Desenhar marcas", "Dessiner des motifs", "Disegna i segni", "模様を描く"],
    "Outer ears": ["Außenohren", "Orejas exteriores", "Orelhas externas", "Oreilles extérieures", "Orecchie esterne", "外耳"],
    "Ear fluff": ["Ohrflausch", "Pelusa de las orejas", "Pelinho das orelhas", "Duvet des oreilles", "Ciuffi delle orecchie", "耳の飾り毛"],
    "Neck": ["Hals", "Cuello", "Pescoço", "Cou", "Collo", "首"],
    "Inner ear": ["Innenohr", "Oreja interior", "Orelha interna", "Intérieur de l'oreille", "Interno orecchio", "内耳"],
    "Claws": ["Krallen", "Garras", "Garras", "Griffes", "Artigli", "爪"],
    "Palm pad": ["Ballen", "Almohadilla", "Almofada", "Coussinet", "Cuscinetto", "肉球"],
    "Paw": ["Pfote", "Pata", "Pata", "Patte", "Zampa", "手"],
    "Cuff": ["Bündchen", "Puño", "Punho", "Poignet", "Polsino", "袖口"],
    "Ears": ["Ohren", "Orejas", "Orelhas", "Oreilles", "Orecchie", "耳"],
    "1 pair": ["1 Paar", "1 par", "1 par", "1 paire", "1 paio", "1組"],
    "2 pairs": ["2 Paare", "2 pares", "2 pares", "2 paires", "2 paia", "2組"],
    "Pairs of ears": ["Ohrenpaare", "Pares de orejas", "Pares de orelhas", "Paires d'oreilles", "Paia di orecchie", "耳の数"],
    "Fur": ["Fell", "Pelaje", "Pelo", "Fourrure", "Pelo", "毛"],
    "Minky": ["Minky", "Minky", "Minky", "Minky", "Minky", "ミンキー"],
    "Main": ["Haupt", "Principal", "Principal", "Principale", "Principale", "メイン"],
    "Colors": ["Farben", "Colores", "Cores", "Couleurs", "Colori", "カラー"],
    "Size": ["Größe", "Tamaño", "Tamanho", "Taille", "Dimensione", "サイズ"],
    "Small": ["Klein", "Pequeña", "Pequena", "Petite", "Piccola", "小"],
    "Medium": ["Mittel", "Mediana", "Média", "Moyenne", "Media", "中"],
    "Big": ["Groß", "Grande", "Grande", "Grande", "Grande", "大"],
    "Add a tail": ["Schweif hinzufügen", "Añadir cola", "Adicionar cauda", "Ajouter une queue", "Aggiungi la coda", "しっぽを追加"],
    "No tail yet": ["Noch kein Schweif", "Aún sin cola", "Ainda sem cauda", "Pas encore de queue", "Ancora nessuna coda", "しっぽはまだありません"],
    "Tail colors": ["Schweiffarben", "Colores de la cola", "Cores da cauda", "Couleurs de la queue", "Colori della coda", "しっぽの色"],
    "Tail color": ["Schweiffarbe", "Color de la cola", "Cor da cauda", "Couleur de la queue", "Colore della coda", "しっぽの色"],
    "Tail size": ["Schweifgröße", "Tamaño de la cola", "Tamanho da cauda", "Taille de la queue", "Dimensione della coda", "しっぽのサイズ"],
    "Tap a part to color it": ["Tippe auf ein Teil, um es einzufärben", "Toca una parte para darle color", "Toque numa parte para colori-la", "Touche une partie pour la colorer", "Tocca una parte per colorarla", "パーツをタップして色を付けます"],
    "Tap a part on the preview, or pick it here. E is the chassis between the fur and the visor. F is the inner ear, in fur or minky.": ["Tippe auf ein Teil in der Vorschau oder wähle es hier. E ist das Chassis zwischen Fell und Visier. F ist das Innenohr, aus Fell oder Minky.", "Toca una parte en la vista previa o elígela aquí. E es el chasis entre el pelaje y el visor. F es la oreja interior, de pelaje o minky.", "Toque numa parte na prévia ou escolha aqui. E é o chassi entre a pelagem e o visor. F é a orelha interna, de pelo ou minky.", "Touche une partie dans l'aperçu ou choisis-la ici. E est le châssis entre la fourrure et la visière. F est l'intérieur de l'oreille, en fourrure ou minky.", "Tocca una parte nell'anteprima o sceglila qui. E è il chassis tra il pelo e il visore. F è l'interno dell'orecchio, in pelo o minky.", "Нажми на нужную часть персонажа в предпросмотре или выбери её здесь. E — шасси между мехом и визором, F — внутренняя часть уха из меха или минки"],
    "Tap a part on the preview, or pick it here. Each part takes its own color. Claws, pad and cuff are minky, a short soft fabric; the paw is fur.": ["Tippe auf ein Teil in der Vorschau oder wähle es hier. Jedes Teil bekommt seine eigene Farbe. Krallen, Ballen und Bündchen sind aus Minky, einem kurzen weichen Stoff; die Pfote ist aus Fell.", "Toca una parte en la vista previa o elígela aquí. Cada parte lleva su propio color. Garras, almohadilla y puño son de minky, una tela corta y suave; la pata es de pelaje.", "Toque numa parte na prévia ou escolha aqui. Cada parte tem sua cor. Garras, almofada e punho são de minky, um tecido curto e macio; a pata é de pelo.", "Touche une partie dans l'aperçu ou choisis-la ici. Chaque partie a sa couleur. Griffes, coussinet et poignet sont en minky, un tissu court et doux ; la patte est en fourrure.", "Tocca una parte nell'anteprima o sceglila qui. Ogni parte ha il suo colore. Artigli, cuscinetto e polsino sono in minky, un tessuto corto e morbido; la zampa è in pelo.", "Нажми на нужную часть лапы в предпросмотре или выбери её здесь. Для каждой части можно задать свой цвет. Когти, подушечки и манжеты покрыты мягкой тканью минки, лапы — мехом"],
    "The main color fills the tail. Extra colors show next to it so we know your markings.": ["Die Hauptfarbe füllt den Schweif. Weitere Farben stehen daneben, damit wir deine Muster kennen.", "El color principal llena la cola. Los colores extra se muestran al lado para conocer tus marcas.", "A cor principal preenche a cauda. As cores extras aparecem ao lado para conhecermos suas marcas.", "La couleur principale remplit la queue. Les couleurs en plus s'affichent à côté pour connaître tes motifs.", "Il colore principale riempie la coda. I colori extra compaiono accanto, così conosciamo i tuoi segni.", "メインカラーがしっぽ全体に入ります。追加の色は横に表示され、模様の参考になります。"],
    "Add a tail first, then draw on it.": ["Füge zuerst einen Schweif hinzu und male dann darauf.", "Primero añade una cola y luego dibuja en ella.", "Adicione uma cauda primeiro e depois desenhe nela.", "Ajoute d'abord une queue, puis dessine dessus.", "Aggiungi prima una coda, poi disegnaci sopra.", "まずしっぽを追加してから描いてください。"],
    "Brush": ["Pinsel", "Pincel", "Pincel", "Pinceau", "Pennello", "ブラシ"],
    "Eraser": ["Radierer", "Borrador", "Borracha", "Gomme", "Gomma", "消しゴム"],
    "Brush and eraser size": ["Pinsel- und Radierergröße", "Tamaño de pincel y borrador", "Tamanho do pincel e da borracha", "Taille du pinceau et de la gomme", "Dimensione di pennello e gomma", "ブラシと消しゴムのサイズ"],
    "Realistic fur": ["Realistisches Fell", "Pelaje realista", "Pelo realista", "Fourrure réaliste", "Pelo realistico", "リアルな毛"],
    "Marking color": ["Musterfarbe", "Color de la marca", "Cor da marca", "Couleur du motif", "Colore del segno", "模様の色"],
    "Markings": ["Muster", "Marcas", "Marcas", "Motifs", "Segni", "模様"],
    "Undo": ["Rückgängig", "Deshacer", "Desfazer", "Annuler", "Annulla", "元に戻す"],
    "Redo": ["Wiederholen", "Rehacer", "Refazer", "Rétablir", "Ripeti", "やり直す"],
    "Clear": ["Leeren", "Borrar", "Limpar", "Effacer", "Cancella", "クリア"],
    "Fit to view": ["Einpassen", "Ajustar a la vista", "Ajustar à tela", "Ajuster à la vue", "Adatta alla vista", "全体表示"],
    "Zoom in": ["Vergrößern", "Acercar", "Aproximar", "Zoom avant", "Ingrandisci", "拡大"],
    "Zoom out": ["Verkleinern", "Alejar", "Afastar", "Zoom arrière", "Riduci", "縮小"],
    "Move": ["Verschieben", "Mover", "Mover", "Déplacer", "Sposta", "移動"],
    "Invert": ["Umkehren", "Invertir", "Inverter", "Inverser", "Inverti", "反転"],
    "Custom colors": ["Eigene Farben", "Colores personalizados", "Cores personalizadas", "Couleurs personnalisées", "Colori personalizzati", "カスタムカラー"],
    "Included": ["Inklusive", "Incluidos", "Incluídas", "Incluses", "Inclusi", "標準"],
    "included": ["inklusive", "incluido", "incluído", "inclus", "incluso", "標準"],
    "custom": ["eigene", "personalizado", "personalizado", "personnalisé", "personalizzato", "カスタム"],
    "Eyes": ["Augen", "Ojos", "Olhos", "Yeux", "Occhi", "目"],
    "Mouth": ["Mund", "Boca", "Boca", "Bouche", "Bocca", "口"],
    "Nose": ["Nase", "Nariz", "Nariz", "Nez", "Naso", "鼻"],
    "EYES": ["AUGEN", "OJOS", "OLHOS", "YEUX", "OCCHI", "目"],
    "MOUTH": ["MUND", "BOCA", "BOCA", "BOUCHE", "BOCCA", "口"],
    "NOSE": ["NASE", "NARIZ", "NARIZ", "NEZ", "NASO", "鼻"],
    "Pick a slot, then tap an expression to load it. Your Protogen switches between these 8 live.": ["Wähle einen Platz und tippe dann auf einen Ausdruck. Dein Protogen wechselt live zwischen diesen 8.", "Elige un hueco y toca una expresión para cargarla. Tu Protogen alterna entre estas 8 en vivo.", "Escolha um espaço e toque numa expressão para carregá-la. Seu Protogen alterna entre estas 8 ao vivo.", "Choisis un emplacement puis touche une expression pour la charger. Ton Protogen alterne entre ces 8 en direct.", "Scegli uno slot, poi tocca un'espressione per caricarla. Il tuo Protogen passa da una all'altra di queste 8 dal vivo.", "スロットを選び、表情をタップして読み込みます。プロトゲンはこの8つを切り替えて表示します。"],
    "Library": ["Bibliothek", "Biblioteca", "Biblioteca", "Bibliothèque", "Libreria", "ライブラリ"],
    "Yours": ["Deine", "Tuyas", "Suas", "Les tiennes", "Tue", "マイ"],
    "Draw": ["Zeichnen", "Dibujar", "Desenhar", "Dessiner", "Disegna", "描く"],
    "Empty": ["Leer", "Vacío", "Vazio", "Vide", "Vuoto", "空き"],
    "Edit": ["Bearbeiten", "Editar", "Editar", "Modifier", "Modifica", "編集"],
    "Delete": ["Löschen", "Eliminar", "Excluir", "Supprimer", "Elimina", "削除"],
    "Expression name": ["Name des Ausdrucks", "Nombre de la expresión", "Nome da expressão", "Nom de l'expression", "Nome dell'espressione", "表情の名前"],
    "Light at least one LED to save.": ["Schalte mindestens eine LED ein, um zu speichern.", "Enciende al menos un LED para guardar.", "Acenda pelo menos um LED para salvar.", "Allume au moins une LED pour enregistrer.", "Accendi almeno un LED per salvare.", "保存するには少なくとも1つのLEDを点灯してください。"],
    "Cancel": ["Abbrechen", "Cancelar", "Cancelar", "Annuler", "Annulla", "キャンセル"],
    "TAP TO EDIT": ["ZUM BEARBEITEN TIPPEN", "TOCA PARA EDITAR", "TOQUE PARA EDITAR", "TOUCHE POUR MODIFIER", "TOCCA PER MODIFICARE", "タップして編集"],
    "You draw the side you see on the preview. The other side of the visor mirrors it.": ["Du zeichnest die Seite, die du in der Vorschau siehst. Die andere Seite des Visiers wird gespiegelt.", "Dibujas el lado que ves en la vista previa. El otro lado del visor se refleja.", "Você desenha o lado que vê na prévia. O outro lado do visor é espelhado.", "Tu dessines le côté visible dans l'aperçu. L'autre côté de la visière est en miroir.", "Disegni il lato che vedi nell'anteprima. L'altro lato del visore è speculare.", "プレビューに見えている側を描きます。反対側は左右反転で反映されます。"],
    "back of the visor →": ["Rückseite des Visiers →", "parte trasera del visor →", "parte de trás do visor →", "arrière de la visière →", "retro del visore →", "バイザー後方 →"],
    "← snout": ["← Schnauze", "← hocico", "← focinho", "← museau", "← muso", "← 鼻先"],
    "Face close-up": ["Gesicht in Nahaufnahme", "Primer plano de la cara", "Close do rosto", "Gros plan du visage", "Primo piano del viso", "顔のアップ"],
    "Cheek logo close-up": ["Wangenlogo in Nahaufnahme", "Primer plano del logo", "Close do logo da bochecha", "Gros plan du logo de joue", "Primo piano del logo guancia", "ほっぺロゴのアップ"],
    "Original mouth": ["Originalmund", "Boca original", "Boca original", "Bouche d'origine", "Bocca originale", "オリジナルの口"],
    "Original nose": ["Originalnase", "Nariz original", "Nariz original", "Nez d'origine", "Naso originale", "オリジナルの鼻"],
    "A crest over the top of the head that flows into a mullet down the back.": ["Ein Kamm über den Kopf, der hinten in eine Mähne übergeht.", "Una cresta sobre la cabeza que baja en melena por la espalda.", "Uma crista no topo da cabeça que desce como juba pelas costas.", "Une crête sur le dessus de la tête qui descend en crinière dans le dos.", "Una cresta sopra la testa che scende come una criniera sul retro.", "頭頂から後ろへ流れるたてがみ。"],
    "A fringe falling forward over the visor.": ["Ein Pony, der nach vorn über das Visier fällt.", "Un flequillo que cae sobre el visor.", "Uma franja caindo sobre o visor.", "Une frange qui tombe sur la visière.", "Un ciuffo che ricade sul visore.", "バイザーにかかる前髪。"],
    "Metal hoops pierced along the ear.": ["Metallringe entlang des Ohrs.", "Aros de metal a lo largo de la oreja.", "Argolas de metal ao longo da orelha.", "Anneaux en métal le long de l'oreille.", "Anelli di metallo lungo l'orecchio.", "耳に沿った金属のピアス。"],
    "Rounded fin behind the cheek disc.": ["Abgerundete Flosse hinter der Wangenscheibe.", "Aleta redondeada detrás del disco.", "Aleta arredondada atrás do disco.", "Aileron arrondi derrière le disque.", "Pinna arrotondata dietro il disco.", "ほっぺディスク後ろの丸いフィン。"],
    "Pointed fin behind the cheek disc.": ["Spitze Flosse hinter der Wangenscheibe.", "Aleta en punta detrás del disco.", "Aleta pontuda atrás do disco.", "Aileron pointu derrière le disque.", "Pinna appuntita dietro il disco.", "ほっぺディスク後ろの尖ったフィン。"],
    "Chassis color:": ["Chassisfarbe:", "Color del chasis:", "Cor do chassi:", "Couleur du châssis :", "Colore del chassis:", "シャーシの色:"],
    ". Change it in step 01, zone E.": [". Ändern in Schritt 01, Zone E.", ". Cámbialo en el paso 01, zona E.", ". Altere no passo 01, zona E.", ". Modifie-la à l'étape 01, zone E.", ". Cambialo nel passo 01, zona E.", "。ステップ01のゾーンEで変更できます。"],
    "Upload": ["Hochladen", "Subir", "Enviar", "Importer", "Carica", "アップロード"],
    "No logo": ["Kein Logo", "Sin logo", "Sem logo", "Pas de logo", "Nessun logo", "ロゴなし"],
    "Search logos": ["Logos suchen", "Buscar logos", "Buscar logos", "Chercher un logo", "Cerca loghi", "ロゴを検索"],
    "All": ["Alle", "Todos", "Todos", "Tous", "Tutti", "すべて"],
    "Letters & Numbers": ["Buchstaben & Zahlen", "Letras y números", "Letras e números", "Lettres et chiffres", "Lettere e numeri", "文字と数字"],
    "Furry": ["Furry", "Furry", "Furry", "Furry", "Furry", "ケモノ"],
    "Tech": ["Tech", "Tecnología", "Tecnologia", "Tech", "Tech", "テック"],
    "Hearts & Bolts": ["Herzen & Blitze", "Corazones y rayos", "Corações e raios", "Cœurs et éclairs", "Cuori e fulmini", "ハートと稲妻"],
    "Stars": ["Sterne", "Estrellas", "Estrelas", "Étoiles", "Stelle", "星"],
    "Geometry": ["Geometrie", "Geometría", "Geometria", "Géométrie", "Geometria", "図形"],
    "Nature": ["Natur", "Naturaleza", "Natureza", "Nature", "Natura", "自然"],
    "Symbols": ["Symbole", "Símbolos", "Símbolos", "Symboles", "Simboli", "シンボル"],
    "Classic": ["Klassisch", "Clásicos", "Clássicos", "Classiques", "Classici", "クラシック"],
    "No logo matches. Try another word, or upload your own.": ["Kein passendes Logo. Versuche ein anderes Wort oder lade dein eigenes hoch.", "Ningún logo coincide. Prueba otra palabra o sube el tuyo.", "Nenhum logo encontrado. Tente outra palavra ou envie o seu.", "Aucun logo trouvé. Essaie un autre mot ou importe le tien.", "Nessun logo trovato. Prova un'altra parola o carica il tuo.", "該当するロゴがありません。別の言葉で探すか、自分のロゴをアップロードしてください。"],
    "Drop your logo here, or pick a file. PNG, JPG, WEBP or SVG, up to 2 MB. Free.": ["Zieh dein Logo hierher oder wähle eine Datei. PNG, JPG, WEBP oder SVG, bis 2 MB. Kostenlos.", "Suelta tu logo aquí o elige un archivo. PNG, JPG, WEBP o SVG, hasta 2 MB. Gratis.", "Solte seu logo aqui ou escolha um arquivo. PNG, JPG, WEBP ou SVG, até 2 MB. Grátis.", "Dépose ton logo ici ou choisis un fichier. PNG, JPG, WEBP ou SVG, jusqu'à 2 Mo. Gratuit.", "Trascina qui il tuo logo o scegli un file. PNG, JPG, WEBP o SVG, fino a 2 MB. Gratis.", "ここにロゴをドロップするか、ファイルを選んでください。PNG・JPG・WEBP・SVG、2MBまで。無料。"],
    "Choose file": ["Datei wählen", "Elegir archivo", "Escolher arquivo", "Choisir un fichier", "Scegli file", "ファイルを選択"],
    "Replace file": ["Datei ersetzen", "Cambiar archivo", "Trocar arquivo", "Remplacer le fichier", "Sostituisci file", "ファイルを変更"],
    "Background": ["Hintergrund", "Fondo", "Fundo", "Fond", "Sfondo", "背景"],
    "Logo": ["Logo", "Logo", "Logo", "Logo", "Logo", "ロゴ"],
    "Disc": ["Scheibe", "Disco", "Disco", "Disque", "Disco", "ディスク"],
    "We recreate your logo in the logo color, on the background color.": ["Wir setzen dein Logo in der Logofarbe auf der Hintergrundfarbe um.", "Recreamos tu logo en el color del logo, sobre el color de fondo.", "Recriamos seu logo na cor do logo, sobre a cor de fundo.", "Nous recréons ton logo dans la couleur du logo, sur la couleur de fond.", "Ricreiamo il tuo logo nel colore del logo, sul colore di sfondo.", "ロゴはロゴ色で、背景色の上に再現します。"],
    "No logo on the cheek disc. Pick the color the disc comes in.": ["Kein Logo auf der Wangenscheibe. Wähle die Farbe der Scheibe.", "Sin logo en el disco. Elige el color del disco.", "Sem logo no disco. Escolha a cor do disco.", "Pas de logo sur le disque. Choisis la couleur du disque.", "Nessun logo sul disco. Scegli il colore del disco.", "ほっぺディスクにロゴは入りません。ディスクの色を選んでください。"],
    "Reset": ["Zurücksetzen", "Restablecer", "Redefinir", "Réinitialiser", "Reimposta", "リセット"],
    "Move left / right": ["Links / rechts", "Izquierda / derecha", "Esquerda / direita", "Gauche / droite", "Sinistra / destra", "左右に移動"],
    "Move up / down": ["Hoch / runter", "Arriba / abajo", "Cima / baixo", "Haut / bas", "Su / giù", "上下に移動"],
    "Or drag the preview above to move your image.": ["Oder zieh die Vorschau oben, um dein Bild zu verschieben.", "O arrastra la vista previa de arriba para mover tu imagen.", "Ou arraste a prévia acima para mover sua imagem.", "Ou fais glisser l'aperçu ci-dessus pour déplacer ton image.", "Oppure trascina l'anteprima qui sopra per spostare l'immagine.", "上のプレビューをドラッグしても画像を動かせます。"],
    "Center": ["Zentrieren", "Centrar", "Centralizar", "Centrer", "Centra", "中央に戻す"],
    "Drag to move your image": ["Ziehen, um dein Bild zu verschieben", "Arrastra para mover tu imagen", "Arraste para mover sua imagem", "Glisse pour déplacer ton image", "Trascina per spostare l'immagine", "ドラッグで画像を移動"],
    "Your ref sheet": ["Dein Ref-Sheet", "Tu hoja de referencia", "Sua ficha de referência", "Ta fiche de référence", "Il tuo reference sheet", "あなたのリファレンスシート"],
    "Name your protogen": ["Gib deinem Protogen einen Namen", "Ponle nombre a tu protogen", "Dê um nome ao seu protogen", "Donne un nom à ton protogen", "Dai un nome al tuo protogen", "プロトゲンに名前を付けよう"],
    "It goes on your ref, top left. Leave it empty if they don't have a name yet.": ["Er steht oben links auf deiner Ref. Lass das Feld leer, wenn es noch keinen Namen gibt.", "Aparece arriba a la izquierda en tu ref. Déjalo vacío si aún no tiene nombre.", "Aparece no canto superior esquerdo da ref. Deixe vazio se ainda não tiver nome.", "Il apparaît en haut à gauche de ta ref. Laisse vide s'il n'a pas encore de nom.", "Va sulla ref, in alto a sinistra. Lascialo vuoto se non ha ancora un nome.", "リファレンスの左上に入ります。まだ名前がなければ空欄でOK。"],
    "Protogen name": ["Name des Protogens", "Nombre del protogen", "Nome do protogen", "Nom du protogen", "Nome del protogen", "プロトゲンの名前"],
    "Skip": ["Überspringen", "Omitir", "Pular", "Passer", "Salta", "スキップ"],
    "Download": ["Herunterladen", "Descargar", "Baixar", "Télécharger", "Scarica", "ダウンロード"],
    "Preparing…": ["Wird vorbereitet…", "Preparando…", "Preparando…", "Préparation…", "Preparazione…", "準備中…"],
    "Your ref": ["Deine Ref", "Tu ref", "Sua ref", "Ta ref", "La tua ref", "あなたのリファレンス"],
    "Saving isn't available here. Right-click or long-press the image to save it.": ["Speichern ist hier nicht möglich. Rechtsklick oder lange auf das Bild drücken, um es zu speichern.", "Aquí no se puede guardar. Haz clic derecho o mantén pulsada la imagen para guardarla.", "Não é possível salvar aqui. Clique com o botão direito ou segure a imagem para salvá-la.", "L'enregistrement n'est pas disponible ici. Fais un clic droit ou un appui long sur l'image.", "Qui non si può salvare. Fai clic destro o tieni premuta l'immagine per salvarla.", "ここでは保存できません。画像を右クリックまたは長押しして保存してください。"],
    "The ref could not be made. Try again in a moment.": ["Die Ref konnte nicht erstellt werden. Versuche es gleich noch einmal.", "No se pudo crear la ref. Inténtalo de nuevo en un momento.", "Não foi possível criar a ref. Tente de novo em instantes.", "La ref n'a pas pu être créée. Réessaie dans un instant.", "Non è stato possibile creare la ref. Riprova tra poco.", "リファレンスを作成できませんでした。少し待ってからもう一度お試しください。"],
    "Close": ["Schließen", "Cerrar", "Fechar", "Fermer", "Chiudi", "閉じる"],
    "Light mode": ["Heller Modus", "Modo claro", "Modo claro", "Mode clair", "Modalità chiara", "ライトモード"],
    "Dark mode": ["Dunkler Modus", "Modo oscuro", "Modo escuro", "Mode sombre", "Modalità scura", "ダークモード"],
    "Switch to light mode": ["Zum hellen Modus wechseln", "Cambiar a modo claro", "Mudar para o modo claro", "Passer en mode clair", "Passa alla modalità chiara", "ライトモードに切り替え"],
    "Switch to dark mode": ["Zum dunklen Modus wechseln", "Cambiar a modo oscuro", "Mudar para o modo escuro", "Passer en mode sombre", "Passa alla modalità scura", "ダークモードに切り替え"],
    "None": ["Keine", "Ninguno", "Nenhum", "Aucun", "Nessuno", "なし"],
    "no tail": ["kein Schweif", "sin cola", "sem cauda", "sans queue", "nessuna coda", "しっぽなし"],
    "Nothing here yet. Hit": ["Hier ist noch nichts. Tippe auf", "Aún no hay nada. Pulsa", "Ainda não há nada. Toque em", "Rien pour l'instant. Touche", "Ancora niente qui. Premi", "まだ何もありません。次を押してください:"]
  };
  (function(){var k="Tap a part on the preview, or pick it here. E is the chassis between the fur and the visor. F is the inner ear, in fur or minky.";D[k.slice(0,-1)]=D[k].map(function(v){return v.replace(/[.。]$/,"")});})();
  // tour + own UI
  var T = {
    next: ["Weiter", "Siguiente", "Próximo", "Suivant", "Avanti", "次へ", "Next"],
    done: ["Fertig", "Listo", "Pronto", "Terminé", "Fatto", "完了", "Done"],
    close: ["Tour schließen", "Cerrar el tutorial", "Fechar o tutorial", "Fermer le tutoriel", "Chiudi il tutorial", "ツアーを閉じる", "Close the tour"],
    hint: ["Neu hier? Mach die kurze Tour.", "¿Nuevo aquí? Haz el tour rápido.", "Primeira vez? Faça o tour rápido.", "Nouveau ici ? Fais le petit tour.", "Prima volta qui? Fai il tour veloce.", "はじめて? クイックツアーをどうぞ。", "New here? Take the quick tour."],
    start: ["Tour starten", "Empezar", "Começar", "Commencer", "Inizia", "ツアー開始", "Start the tour"],
    lang: ["Sprache", "Idioma", "Idioma", "Langue", "Lingua", "言語", "Language"]
  };
  var STEPS = [
    { sel: '[data-pds="preview"]', t: ["Dein Protogen, live", "Tu protogen, en vivo", "Seu protogen, ao vivo", "Ton protogen, en direct", "Il tuo protogen, dal vivo", "あなたのプロトゲン", "Your protogen, live"], x: ["Alles, was du änderst, erscheint hier. Tippe auf Fell, Ohr oder Hals, um das Teil auszuwählen.", "Todo lo que cambies aparece aquí. Toca el pelaje, una oreja o el cuello para elegir esa parte.", "Tudo o que você muda aparece aqui. Toque na pelagem, numa orelha ou no pescoço para escolher a parte.", "Tout ce que tu changes apparaît ici. Touche la fourrure, une oreille ou le cou pour choisir la partie.", "Tutto quello che cambi appare qui. Tocca il pelo, un orecchio o il collo per scegliere quella parte.", "変更はすべてここに表示されます。毛・耳・首をタップしてパーツを選べます。", "Everything you change shows up here. Tap the fur, an ear or the neck to pick that part."] },
    { sel: '[data-pds="views"]', t: ["Kopf, Pfoten, Schweif", "Cabeza, patas, cola", "Cabeça, patas, cauda", "Tête, pattes, queue", "Testa, zampe, coda", "頭・手・しっぽ", "Head, paws, tail"], x: ["Wechsle hier die Ansicht, um Pfoten und Schweif zu gestalten.", "Cambia la vista aquí para diseñar las patas y la cola.", "Troque a vista aqui para criar as patas e a cauda.", "Change de vue ici pour créer les pattes et la queue.", "Cambia vista qui per creare zampe e coda.", "ここで表示を切り替えて、手やしっぽもデザインできます。", "Switch the view here to design the paws and the tail."] },
    { sel: '[data-pds-step="1"] h2', t: ["Fell & Körper", "Pelaje y cuerpo", "Pelagem e corpo", "Fourrure et corps", "Pelo e corpo", "毛並みとボディ", "Fur & body"], x: ["Wähle Fell- und Minkyfarben für Kopf, Pfoten und Schweif. Mit dem Pinsel malst du Muster aufs Fell.", "Elige los colores de pelaje y minky para cabeza, patas y cola. Con el pincel dibujas marcas en el pelaje.", "Escolha as cores de pelo e minky da cabeça, patas e cauda. Com o pincel você desenha marcas na pelagem.", "Choisis les couleurs de fourrure et de minky pour la tête, les pattes et la queue. Le pinceau dessine des motifs.", "Scegli i colori di pelo e minky per testa, zampe e coda. Col pennello disegni i segni sul pelo.", "頭・手・しっぽの毛とミンキーの色を選びます。ブラシで毛に模様も描けます。", "Pick the fur and minky colors for head, paws and tail. The brush paints markings on the fur."] },
    { sel: '[data-pds-step="2"] h2', t: ["LED-Visier", "Visor LED", "Visor LED", "Visière LED", "Visore LED", "LEDバイザー", "LED visor"], x: ["Die Farbe der LEDs im Visier.", "El color de los LED del visor.", "A cor dos LEDs do visor.", "La couleur des LED de la visière.", "Il colore dei LED del visore.", "バイザーのLEDの色です。", "The color of the LEDs in the visor."] },
    { sel: '[data-pds-step="3"] h2', t: ["Ausdrücke", "Expresiones", "Expressões", "Expressions", "Espressioni", "表情", "Expressions"], x: ["Wähle die 8 Ausdrücke deines Protogens. Augen, Mund und Nase kannst du auch selbst zeichnen.", "Elige las 8 expresiones de tu protogen. También puedes dibujar tus propios ojos, boca y nariz.", "Escolha as 8 expressões do seu protogen. Você também pode desenhar olhos, boca e nariz.", "Choisis les 8 expressions de ton protogen. Tu peux aussi dessiner tes propres yeux, bouche et nez.", "Scegli le 8 espressioni del tuo protogen. Puoi anche disegnare occhi, bocca e naso.", "プロトゲンの8つの表情を選びます。目・口・鼻を自分で描くこともできます。", "Choose the 8 expressions of your protogen. You can also draw your own eyes, mouth and nose."] },
    { sel: '[data-pds-step="4"] h2', t: ["Zubehör", "Accesorios", "Acessórios", "Accessoires", "Accessori", "アクセサリー", "Accessories"], x: ["Füge Kamm, Pony oder Ohrringe hinzu.", "Añade cresta, flequillo o pendientes.", "Adicione crista, franja ou brincos.", "Ajoute une crête, une frange ou des boucles d'oreilles.", "Aggiungi cresta, ciuffo o orecchini.", "たてがみ・前髪・ピアスを追加できます。", "Add a crest, a fringe or earrings."] },
    { sel: '[data-pds-step="5"] h2', t: ["Chassis", "Chasis", "Chassi", "Châssis", "Chassis", "シャーシ", "Chassis"], x: ["Die Form der Flosse hinter der Wange. Die Farbe wählst du in Schritt 01, Zone E.", "La forma de la aleta detrás de la mejilla. El color se elige en el paso 01, zona E.", "O formato da aleta atrás da bochecha. A cor fica no passo 01, zona E.", "La forme de l'aileron derrière la joue. La couleur se choisit à l'étape 01, zone E.", "La forma della pinna dietro la guancia. Il colore si sceglie nel passo 01, zona E.", "ほっぺ後ろのフィンの形です。色はステップ01のゾーンEで選びます。", "The shape of the fin behind the cheek. Its color is picked in step 01, zone E."] },
    { sel: '[data-pds-step="6"] h2', t: ["Wangenlogo", "Logo de mejilla", "Logo da bochecha", "Logo de joue", "Logo guancia", "ほっぺロゴ", "Cheek logo"], x: ["Such dir ein Logo aus oder lade dein eigenes hoch. Größe und Position sind einstellbar.", "Elige un logo de la biblioteca o sube el tuyo. Puedes ajustar tamaño y posición.", "Escolha um logo da biblioteca ou envie o seu. Tamanho e posição são ajustáveis.", "Choisis un logo de la bibliothèque ou importe le tien. Taille et position sont réglables.", "Scegli un logo dalla libreria o carica il tuo. Puoi regolare dimensione e posizione.", "ライブラリからロゴを選ぶか、自分のロゴをアップロード。サイズと位置も調整できます。", "Pick a logo from the library or upload your own. Size and position are adjustable."] },
    { sel: '[data-pds="download"]', t: ["Fertig? Ref herunterladen", "¿Listo? Descarga tu ref", "Pronto? Baixe sua ref", "Terminé ? Télécharge ta ref", "Finito? Scarica la ref", "完成したら", "Done? Download your ref"], x: ["Ein Bild mit allen Farben und Ausdrücken. Schick es uns mit deiner Commission.", "Una imagen con todos los colores y expresiones. Envíanosla con tu comisión.", "Uma imagem com todas as cores e expressões. Envie com a sua encomenda.", "Une image avec toutes les couleurs et expressions. Envoie-la avec ta commande.", "Un'immagine con tutti i colori e le espressioni. Mandacela con la tua commissione.", "全ての色と表情が入った1枚の画像です。コミッションと一緒に送ってください。", "One image with every color and expression. Send it to us with your commission."] },
    { sel: '[data-pds="lang"]', t: ["Sprache", "Idioma", "Idioma", "Langue", "Lingua", "言語", "Language"], x: ["Hier änderst du die Sprache.", "Cambia el idioma aquí.", "Mude o idioma aqui.", "Change la langue ici.", "Cambia la lingua da qui.", "ここで言語を変更できます。", "Change the language here."] },
    { sel: '[data-pds="reset"]', t: ["Neu starten", "Empezar de nuevo", "Recomeçar", "Recommencer", "Ricomincia", "最初から", "Start over"], x: ["Löscht alles und gibt dir einen frischen Protogen. Dein Entwurf bleibt sonst auf diesem Gerät gespeichert.", "Borra todo y te da un protogen nuevo. Si no, tu borrador queda guardado en este dispositivo.", "Apaga tudo e começa um protogen novo. Caso contrário, o rascunho fica salvo neste dispositivo.", "Efface tout pour repartir d'un protogen neuf. Sinon, ton brouillon reste sur cet appareil.", "Cancella tutto e riparti da un protogen nuovo. Altrimenti la bozza resta salvata su questo dispositivo.", "すべてを消して新しいプロトゲンから始めます。それ以外の時は下書きがこの端末に保存されます。", "Clears everything for a fresh protogen. Otherwise your draft stays saved on this device."] }
  ];

  var lang = "ru";
  var RU = {
    "Draft kept on this device": "Черновик сохранён на этом устройстве", "How it works": "Как пользоваться",
    "Start over": "Начать заново", "Tap again": "Нажми ещё раз", "to reset": "для сброса",
    "Tap again to reset": "Нажми ещё раз, чтобы сбросить", "/ Configurator": "/ Конструктор",
    "Fur & body": "Мех и тело", "LED visor": "LED-визор", "Expressions": "Выражения",
    "Accessories": "Аксессуары", "Chassis": "Шасси", "Cheek logo": "Логотип на щеке",
    "Download your ref": "Скачать реф-лист", "Download your ref sheet": "Скачать лист персонажа",
    "Head": "Голова", "Paws": "Лапы", "Tail": "Хвост", "HEAD": "ГОЛОВА", "PAWS": "ЛАПЫ", "TAIL": "ХВОСТ",
    "Base colors": "Основные цвета", "Draw markings": "Рисовать узоры", "Outer ears": "Внешняя часть ушей",
    "Ear fluff": "Пух на ушах", "Neck": "Шея", "Inner ear": "Внутренняя часть уха", "Claws": "Когти",
    "Palm pad": "Подушечка лапы", "Paw": "Лапа", "Cuff": "Манжета", "Ears": "Уши",
    "1 pair": "1 пара", "2 pairs": "2 пары", "Pairs of ears": "Пар ушей", "Fur": "Мех", "Minky": "Минкин",
    "Main": "Основной", "Colors": "Цвета", "Size": "Размер", "Small": "Маленький", "Medium": "Средний", "Big": "Большой",
    "Add a tail": "Добавить хвост", "No tail yet": "Хвоста пока нет", "Tail colors": "Цвета хвоста",
    "Tail color": "Цвет хвоста", "Tail size": "Размер хвоста", "Tap a part to color it": "Нажми на часть, чтобы выбрать цвет",
    "Tap a part on the preview, or pick it here. E is the chassis between the fur and the visor. F is the inner ear, in fur or minky.": "Нажми на часть персонажа или выбери её здесь. E — шасси между мехом и визором. F — внутренняя часть уха из меха или минки.",
    "プレビューのパーツをタップするか、ここで選びます。Eは毛とバイザーの間のシャーシ、Fは内耳（毛またはミンキー）です。": "Нажми на нужную часть персонажа в предпросмотре или выбери её здесь. E — шасси между мехом и визором, F — внутренняя часть уха из меха или минки.",
    "Tap a part on the preview, or pick it here. Each part takes its own color. Claws, pad and cuff are minky, a short soft fabric; the paw is fur.": "Нажми на часть персонажа или выбери её здесь. Каждой части можно задать свой цвет. Когти, подушечка и манжета сделаны из коротковорсового мягкого минки, лапа — из меха.",
    "プレビューのパーツをタップするか、ここで選びます。パーツごとに色を付けられます。爪・肉球・袖口は短く柔らかい生地のミンキー、手は毛です。": "Нажми на нужную часть лапы в предпросмотре или выбери её здесь. Для каждой части можно задать свой цвет. Когти, подушечки и манжеты покрыты мягкой тканью минки, лапы — мехом.",
    "The main color fills the tail. Extra colors show next to it so we know your markings.": "Основной цвет задаёт цвет всего хвоста. Дополнительные цвета рядом показывают его узоры.",
    "Add a tail first, then draw on it.": "Сначала добавь хвост, затем рисуй на нём.", "Brush": "Кисть", "Eraser": "Ластик",
    "Brush and eraser size": "Размер кисти и ластика", "Realistic fur": "Реалистичный мех", "Marking color": "Цвет узора",
    "Markings": "Узоры", "Undo": "Отменить", "Redo": "Повторить", "Clear": "Очистить", "Fit to view": "Вписать в область",
    "Draw on the fur and the ears. Visor, chassis, cheek logo, crest and tuft stay clean.": "Рисуй по меху и ушам. Визор, шасси, логотип на щеке, гребень и чёлка останутся чистыми.",
    "Only the paw fur takes markings. Claws, pad and cuff stay clean.": "Узоры можно рисовать только на меху лап. Когти, подушечки и манжеты останутся чистыми.",
    "Each tail size keeps its own markings.": "У каждого размера хвоста свои узоры.",
    "Your lines get smoothed out a little when you lift the pen. Zoom with the buttons on the preview, the mouse wheel or two fingers.": "Когда отпускаешь перо, линии слегка сглаживаются. Увеличивай изображение кнопками предпросмотра, колёсиком мыши или двумя пальцами.",
    "When you lift the pen, the stroke turns into fur clumps that follow the way the fur lies, and closes small gaps up to the lines.": "Когда отпускаешь перо, штрих превращается в пряди по направлению меха и заполняет небольшие промежутки между линиями.",
    "Plain round brush: the stroke stays exactly as you draw it.": "Обычная круглая кисть: штрих остаётся таким, каким ты его нарисовал.",
    "Zoom in": "Увеличить", "Zoom out": "Уменьшить", "Move": "Переместить", "Invert": "Инвертировать",
    "Custom colors": "Свои цвета", "Included": "Включено", "included": "включено", "custom": "свой",
    "Eyes": "Глаза", "Mouth": "Рот", "Nose": "Нос", "EYES": "ГЛАЗА", "MOUTH": "РОТ", "NOSE": "НОС",
    "Pick a slot, then tap an expression to load it. Your Protogen switches between these 8 live.": "Выбери ячейку, затем нажми на выражение, чтобы загрузить его. Персонаж будет переключаться между 8 выражениями.",
    "Library": "Библиотека", "Yours": "Свои", "Draw": "Рисовать", "Empty": "Пусто", "Edit": "Изменить", "Delete": "Удалить",
    "Expression name": "Название выражения", "Light at least one LED to save.": "Включи хотя бы один светодиод, чтобы сохранить.",
    "Cancel": "Отмена", "TAP TO EDIT": "НАЖМИ, ЧТОБЫ ИЗМЕНИТЬ",
    "You draw the side you see on the preview. The other side of the visor mirrors it.": "Рисуй ту сторону, которую видишь в предпросмотре. Другая сторона визора повторит рисунок.",
    "back of the visor →": "задняя сторона визора →", "← snout": "← морда", "Face close-up": "Крупный план морды",
    "Cheek logo close-up": "Крупный план логотипа на щеке", "Original mouth": "Исходный рот", "Original nose": "Исходный нос",
    "A crest over the top of the head that flows into a mullet down the back.": "Гребень на макушке, переходящий в длинную шерсть на затылке.",
    "A fringe falling forward over the visor.": "Чёлка, спадающая на визор.", "Metal hoops pierced along the ear.": "Металлические кольца вдоль уха.",
    "Rounded fin behind the cheek disc.": "Закруглённый плавник за диском на щеке.", "Pointed fin behind the cheek disc.": "Заострённый плавник за диском на щеке.",
    "Chassis color:": "Цвет шасси:", ". Change it in step 01, zone E.": ". Измени его в шаге 01, зона E.",
    "Upload": "Загрузить", "No logo": "Без логотипа", "Search logos": "Поиск логотипов", "All": "Все",
    "Letters & Numbers": "Буквы и цифры", "Furry": "Фурри", "Tech": "Технологии", "Hearts & Bolts": "Сердца и молнии",
    "Stars": "Звёзды", "Geometry": "Геометрия", "Nature": "Природа", "Symbols": "Символы", "Classic": "Классика",
    "No logo matches. Try another word, or upload your own.": "Логотипов не найдено. Попробуй другое слово или загрузи свой.",
    "Drop your logo here, or pick a file. PNG, JPG, WEBP or SVG, up to 2 MB. Free.": "Перетащи логотип сюда или выбери файл. PNG, JPG, WEBP или SVG до 2 МБ.",
    "Choose file": "Выбрать файл", "Replace file": "Заменить файл", "Background": "Фон", "Logo": "Логотип", "Disc": "Диск",
    "We recreate your logo in the logo color, on the background color.": "Логотип будет отображаться выбранным цветом на выбранном фоне.",
    "No logo on the cheek disc. Pick the color the disc comes in.": "На диске щеки нет логотипа. Выбери цвет диска.", "Reset": "Сбросить",
    "Move left / right": "Сдвинуть влево / вправо", "Move up / down": "Сдвинуть вверх / вниз",
    "Or drag the preview above to move your image.": "Или перетащи изображение в предпросмотре выше.", "Center": "По центру",
    "Drag to move your image": "Перетащи, чтобы переместить изображение", "Your ref sheet": "Лист персонажа",
    "Name your protogen": "Дай имя персонажу", "It goes on your ref, top left. Leave it empty if they don't have a name yet.": "Имя появится в левом верхнем углу листа. Оставь поле пустым, если имени пока нет.",
    "Protogen name": "Имя персонажа", "Skip": "Пропустить", "Download": "Скачать", "Preparing…": "Подготовка…",
    "Your ref": "Твой лист", "Your Protogen ref sheet": "Лист персонажа", "Saving isn't available here. Right-click or long-press the image to save it.": "Сохранение недоступно. Нажми на изображение правой кнопкой мыши или удерживай его, чтобы сохранить.",
    "The ref could not be made. Try again in a moment.": "Не удалось создать лист. Попробуй ещё раз через минуту.", "Close": "Закрыть",
    "Light mode": "Светлая тема", "Dark mode": "Тёмная тема", "Switch to light mode": "Включить светлую тему",
    "Switch to dark mode": "Включить тёмную тему", "None": "Нет", "no tail": "без хвоста", "Nothing here yet. Hit": "Здесь пока пусто. Нажми",
    "Dream Blue": "Голубая мечта", "White": "Белый", "Platinum": "Платина", "Grey Frost": "Серый иней", "Silver Gray": "Серебристо-серый", "Charcoal": "Угольный", "Gray": "Серый", "Pewter": "Оловянный", "Brown": "Коричневый", "Black": "Чёрный",
    "Light Pink": "Светло-розовый", "Blush": "Румянец", "Pink Lemonade": "Розовый лимонад", "Papaya": "Папайя", "Watermelon": "Арбузный", "UV Neon Orange": "УФ-неоновый оранжевый", "Tangerine": "Мандариновый", "Fire Red": "Огненно-красный", "UV Red": "УФ-красный", "Scarlet Red": "Алый",
    "Maroon": "Тёмно-бордовый", "Burgundy": "Бордовый", "Desert Tan": "Песочный", "Mango": "Манго", "Gold": "Золотой", "Orange": "Оранжевый", "Amber": "Янтарный", "Saddle": "Кожаный", "Rust": "Ржавый", "Cafe": "Кофейный",
    "Light Brown": "Светло-коричневый", "Sherbet Orange": "Апельсиновый щербет", "Sunshine": "Солнечный", "UV Neon Yellow": "УФ-неоновый жёлтый", "Ivory": "Слоновая кость", "Golden Yellow": "Золотисто-жёлтый", "Latte": "Латте", "Blonde": "Светлый", "Saffron": "Шафрановый", "Camel": "Верблюжий",
    "Oyster": "Устричный", "Cocoa": "Какао", "UV Neon Green": "УФ-неоновый зелёный", "Lime Green": "Лаймовый", "Wasabe Green": "Васаби", "Olive": "Оливковый", "Hunter Green": "Охотничий зелёный", "Mint": "Мятный", "Spring Green": "Весенний зелёный", "Kelly Green": "Ярко-зелёный",
    "Seafoam": "Морская пена", "Aqua": "Аква", "Teal": "Сине-зелёный", "Turquoise": "Бирюзовый", "UV Neon Turquoise": "УФ-неоновая бирюза", "Electric Blue": "Электрический синий", "Baby Blue": "Небесно-голубой", "Shadow Blue": "Теневой синий", "Dusty Blue": "Пыльно-синий", "Cobalt": "Кобальтовый",
    "Denim": "Джинсовый", "Navy Blue": "Тёмно-синий", "Cornflower Blue": "Васильковый", "Periwinkle": "Барвинковый", "Midnight Purple": "Полуночный фиолетовый", "Royal Blue": "Королевский синий", "Eggplant": "Баклажановый", "Purple": "Фиолетовый", "Lavender": "Лавандовый", "Violet": "Лиловый",
    "Fantasy Purple": "Сказочный фиолетовый", "Grape": "Виноградный", "Bubblegum": "Жвачка", "UV Neon Pink": "УФ-неоновый розовый", "Fuchsia": "Фуксия", "Dusty Rose": "Пыльная роза", "Silver": "Серебряный", "Red": "Красный", "Yellow": "Жёлтый", "Green": "Зелёный", "Cyan": "Голубой", "Blue": "Синий", "Pink": "Розовый",
    "Neutral": "Нейтральное", "Happy": "Радостное", "Angry": "Сердитое", "Sad": "Грустное", "Heart": "Сердце", "Surprised": "Удивлённое", "Sleepy": "Сонное", "Squint": "Прищур", "Unamused": "Недовольное", "Focused": "Сосредоточенное",
    "Dead": "Безжизненное", "Star": "Звезда", "Loading": "Загрузка", "Scanline": "Сканирующая линия", "Glitch": "Глитч", "Uwu": "Уву", "Round": "Круглое", "Dizzy": "Головокружение", "Mad": "Злое", "Vee": "V-образное", "Joy": "Радость", "Peaceful": "Спокойное", "Sparkle": "Сияние", "Teary": "Со слезами", "Sob": "Рыдания", "Shook": "В шоке", "Confused": "Растерянное", "Alert": "Внимательное", "Money": "Деньги", "Furious": "Яростное", "Suspicious": "Подозрительное", "Feral": "Дикое", "Sleeping": "Спящее", "Vibing": "В ритме", "Paw": "Лапа", "Target": "Цель", "Low battery": "Низкий заряд", "Smug": "Самодовольное", "Nervous": "Нервное",
    "Original": "Исходное", "Triangle": "Треугольник", "Small Triangle": "Маленький треугольник", "Dot": "Точка", "Diamond": "Ромб", "Hollow Triangle": "Пустой треугольник", "Bolt": "Молния", "Off": "Выключено", "Smile": "Улыбка", "Open Grin": "Широкая улыбка", "Fangs": "Клыки", "Wave": "Волна", "Cat :3": "Котик :3", "Tongue Out": "Показать язык", "Smirk": "Ухмылка", "Equalizer": "Эквалайзер",
    'Your lines get smoothed out a little when you lift the pen. Zoom with the buttons on the preview, the mouse wheel or two fingers.': 'Когда отпускаешь перо, линия немного сглаживается. Масштаб меняется кнопками предпросмотра, колёсиком мыши или жестом двумя пальцами.',
    'Could not read that file. Try another one.': 'Не удалось прочитать файл. Попробуй выбрать другой.',
    'Customize your own Protogen now': 'Создай своего протогена',
    'Draw markings on the fur with the realistic fur brush, and design your own eyes, mouth and nose: tap them on the visor.': 'Рисуй узоры на мехе кистью «Реалистичный мех», а глаза, рот и нос настраивай нажатием на визор.',
    'Drawing area: draw markings on the fur': 'Область рисования узоров на мехе',
    'Every expression gets its own mouth. Pick an expression, then tap a mouth for it, or draw your own.': 'У каждого выражения свой рот. Выбери выражение и нажми на вариант рта или нарисуй свой.',
    'Everything you see is yours to change. It takes a few minutes, and your build is kept on this device while you work.': 'Здесь можно настроить все детали персонажа. Это займёт несколько минут, а черновик будет сохраняться на этом устройстве.',
    'Fur, LEDs, expressions, accessories, chassis and cheek logo. Open them in any order, nothing is final until you say so.': 'Настрой мех, светодиоды, выражения, аксессуары, шасси и логотип на щеке. Разделы можно проходить в любом порядке — изменения сохраняются как черновик.',
    "It goes on your ref, top left. Leave it empty if they don't have a name yet.": 'Имя появится в левом верхнем углу листа персонажа. Оставь поле пустым, если имени пока нет.',
    'Metal hoops pierced along the ear.': 'Металлические кольца вдоль уха.',
    'No build inside this image. Refs sent through Instagram or WhatsApp lose it: use the original PNG file.': 'В этом изображении нет сохранённой сборки. Изображения, отправленные через Instagram или WhatsApp, теряют её — используй исходный PNG-файл.',
    'No extras yet. Custom LED colors and accessories show up here.': 'Пока нет дополнительных элементов. Здесь появятся свои цвета светодиодов и аксессуары.',
    'One image with your protogen, every fur and minky by name, paint, LEDs and expressions. Send it to us with your commission, and keep the PNG: “Open a ref” loads it back anytime.': 'На одном изображении собраны персонаж, названия цветов меха и минки, узоры, светодиоды и выражения. Отправь его вместе с заказом и сохрани PNG: через «Открыть лист» сборку можно загрузить снова.',
    'One nose for the whole mask: it stays the same while the eyes change. Tap one to try it, or draw your own.': 'Нос общий для всей маски и не меняется вместе с глазами. Нажми на вариант, чтобы посмотреть его, или нарисуй свой.',
    'Open a ref: load a build from a ref PNG': 'Открыть лист персонажа: загрузить настройки из PNG',
    'Pointed fin behind the cheek disc.': 'Заострённый плавник за диском на щеке.',
    'That file is over 2 MB. Export a smaller version and try again.': 'Размер файла превышает 2 МБ. Уменьши его и попробуй снова.',
    'The build saved in this ref replaces the one on screen. Download your current ref first if you want to keep it.': 'Настройки из этого листа заменят текущие. Если хочешь сохранить текущую сборку, сначала скачай её лист.',
    'Use a PNG, JPG, WEBP or SVG file.': 'Выбери файл PNG, JPG, WEBP или SVG.',
    'You can open this again from “How it works” at the top.': 'Эту инструкцию можно снова открыть кнопкой «Как пользоваться» вверху.',
    'Nothing drawn here yet': 'Здесь пока ничего не нарисовано',
    'Tap again to clear': 'Нажми ещё раз, чтобы очистить',
    'Only the paw fur takes markings. Claws, pad and cuff stay clean.': 'Узоры наносятся только на мех лапы. Когти, подушечка и манжета остаются чистыми.',
    'Plain round brush: the stroke stays exactly as you draw it.': 'Обычная круглая кисть: линия остаётся такой, какой ты её нарисовал.',
    'Use on all 8': 'Применить ко всем 8',
    'No tail selected': 'Хвост не выбран',
    'Clear this part': 'Очистить эту часть',
    'Tail color to edit': 'Цвет хвоста для редактирования',
    'Tap a part, pick a color': 'Нажми на часть и выбери цвет',
    'Upload pending': 'Загрузка ожидает обработки',

    'Part to color': 'Часть для окраски',
    'What to edit': 'Что редактировать',
    'Head part': 'Части головы',
    'Paw part': 'Части лапы',
    'Visor part': 'Часть визора',
    'Expression source': 'Источник выражений',
    'Expression slots': 'Ячейки выражений',
    'Preview view': 'Режим предпросмотра',
    'Configuration steps': 'Разделы настройки',
    'Live preview': 'Предпросмотр в реальном времени',
    'Head: tap a part to color it': 'Голова: нажми на часть, чтобы выбрать цвет',
    'Paw: tap a part to color it': 'Лапа: нажми на часть, чтобы выбрать цвет',
    'Edit the eyes': 'Изменить глаза',
    'Edit the mouth': 'Изменить рот',
    'Edit the nose': 'Изменить нос',
    'Close the guide': 'Закрыть инструкцию',
    'Load build': 'Загрузить настройки',
    'Load this build?': 'Загрузить эти настройки?',
    'Logo source': 'Источник логотипа',
    'Add a tail color': 'Добавить цвет хвоста',
    'Extras total': 'Всего дополнительных элементов',
    'Clear slot': 'Очистить ячейку',
    'Make it yours': 'Настрой под себя',
    'Start building': 'Начать настройку',
    'Go through the steps': 'Пройди разделы по порядку',
    'Give it a name to save.': 'Чтобы сохранить, дай имя.',
    'Your mouth': 'Твой рот',
    'Your nose': 'Твой нос',
    'Your tail': 'Твой хвост',
    'Your upload': 'Твой файл',
    'Fur and ears': 'Мех и уши',
    'Fur & ears': 'Мех и уши',
    'No tail': 'Без хвоста',
    'Open a ref': 'Открыть лист',
    'Download your ref sheet': 'Скачать лист персонажа',
    'Cyan on Black': 'Голубой на чёрном',
    'H or hold Space': 'Нажми H или удерживай пробел',
    'Letter A': 'Буква A',
    'Letter B': 'Буква B',
    'Letter C': 'Буква C',
    'Letter D': 'Буква D',
    'Letter E': 'Буква E',
    'Letter F': 'Буква F',
    'Letter G': 'Буква G',
    'Letter H': 'Буква H',
    'Letter I': 'Буква I',
    'Letter J': 'Буква J',
    'Letter K': 'Буква K',
    'Letter L': 'Буква L',
    'Letter M': 'Буква M',
    'Letter N': 'Буква N',
    'Letter O': 'Буква O',
    'Letter P': 'Буква P',
    'Letter Q': 'Буква Q',
    'Letter R': 'Буква R',
    'Letter S': 'Буква S',
    'Letter T': 'Буква T',
    'Letter U': 'Буква U',
    'Letter V': 'Буква V',
    'Letter W': 'Буква W',
    'Letter X': 'Буква X',
    'Letter Y': 'Буква Y',
    'Letter Z': 'Буква Z',
    'Number 0': 'Цифра 0',
    'Number 1': 'Цифра 1',
    'Number 2': 'Цифра 2',
    'Number 3': 'Цифра 3',
    'Number 4': 'Цифра 4',
    'Number 5': 'Цифра 5',
    'Number 6': 'Цифра 6',
    'Number 7': 'Цифра 7',
    'Number 8': 'Цифра 8',
    'Number 9': 'Цифра 9',
    'Claw Marks': 'Следы когтей',
    ':3 Classic': 'Классика :3',
    'UwU Text': 'Надпись «Уву»',
    'OwO Text': 'Надпись «Ово»',
    '>w< Text': 'Надпись «>w<»',
    'Paw Classic': 'Классическая лапа',
    'Paw Outline': 'Контур лапы',
    'Dog Paw Claws': 'Лапа с когтями',
    'Paw Pair': 'Пара лап',
    'Power': 'Питание',
    'Power Ring': 'Кольцо питания',
    'Chip': 'Микросхема',
    'CPU Core': 'Ядро процессора',
    'Circuit Trace': 'Дорожка цепи',
    'Battery Full': 'Полный заряд батареи',
    'Battery Charge': 'Заряд батареи',
    'Battery Heart': 'Батарея с сердцем',
    'Wifi': 'Wi-Fi',
    'Signal Bars': 'Индикатор сигнала',
    'Broadcast': 'Передача сигнала',
    'Sine Wave': 'Синусоида',
    'Square Wave': 'Прямоугольная волна',
    'Heartbeat': 'Сердцебиение',
    'Audio Wave': 'Звуковая волна',
    'Data Glyph': 'Знак данных',
    'Sonar Ping': 'Импульс сонара',
    'Satellite': 'Спутник',
    'Antenna': 'Антенна',
    'Gear 8': 'Шестерёнка 8',
    'Twin Gears': 'Две шестерёнки',
    'Atom': 'Атом',
    'DNA': 'ДНК',
    'Plug': 'Штекер',
    'Cursor': 'Курсор',
    'Code Brackets': 'Скобки кода',
    'Terminal': 'Командная строка',
    'Radiation': 'Радиация',
    'QR Glyph': 'Знак QR-кода',
    'Cloud': 'Облако',
    'Rocket': 'Ракета',
    'UFO': 'НЛО',
    'Resistor': 'Резистор',
    'Ceramic Cap': 'Керамический конденсатор',
    'Electrolytic Cap': 'Электролитический конденсатор',
    'Diode': 'Диод',
    'LED': 'Светодиод',
    'DIP Chip': 'DIP-микросхема',
    'QFP Chip': 'QFP-микросхема',
    'Ground': 'Заземление',
    'Resistor Symbol': 'Символ резистора',
    'Capacitor Symbol': 'Символ конденсатора',
    'Diode Symbol': 'Символ диода',
    'LED Symbol': 'Символ светодиода',
    'OR Gate': 'Логический элемент ИЛИ',
    'Audio Jack': 'Аудиоразъём',
    'Oscilloscope': 'Осциллограф',
    'PCB': 'Печатная плата',
    'Battery Low': 'Низкий заряд батареи',
    'Battery Half': 'Половина заряда батареи',
    'Battery Empty': 'Разряженная батарея',
    'Microphone': 'Микрофон',
    'Speaker': 'Динамик',
    'Joystick': 'Игровой контроллер',
    'Floppy Disk': 'Дискета',
    'Loading Ring': 'Индикатор загрузки',
    'Download': 'Скачать',
    'Sync': 'Синхронизация',
    'Link': 'Ссылка',
    'Fingerprint': 'Отпечаток пальца',
    'Barcode': 'Штрихкод',
    'Command': 'Команда',
    'Neural Net': 'Нейронная сеть',
    'Heart': 'Сердце',
    'Heart Outline': 'Контур сердца',
    'Pixel Heart': 'Пиксельное сердце',
    'Broken Heart': 'Разбитое сердце',
    'Twin Hearts': 'Два сердца',
    'Heart Plus': 'Сердце с плюсом',
    'Bolt': 'Молния',
    'Bolt Slim': 'Тонкая молния',
    'Bolt Ring': 'Молния в кольце',
    'Double Bolt': 'Двойная молния',
    'Bolt Hex': 'Шестиугольная молния',
    'Bolt Rounded': 'Закруглённая молния',
    'High Voltage': 'Высокое напряжение',
    'Bolt Spark': 'Молния с искрами',
    'Star 5': 'Пятиконечная звезда',
    'Star 5 Fat': 'Широкая пятиконечная звезда',
    'Star 4': 'Четырёхконечная звезда',
    'Star 6': 'Шестиконечная звезда',
    'Compass Star': 'Звезда-компас',
    'Sparkle': 'Блеск',
    'Sparkle Twin': 'Два блика',
    'Sparkle Trio': 'Три блика',
    'Star Ring': 'Звезда в кольце',
    'Nautical Star': 'Морская звезда',
    'Asterisk': 'Звёздочка',
    'Asterisk 8': 'Восьмиконечная звезда',
    'Shooting Star': 'Падающая звезда',
    'Hex Nut': 'Шестигранная гайка',
    'Honeycomb': 'Соты',
    'Hex Frame': 'Шестиугольная рамка',
    'Nested Triangles': 'Вложенные треугольники',
    'Triforce Grid': 'Сетка трифорса',
    'Cube Outline': 'Контур куба',
    'Diamond': 'Ромб',
    'Chevron Stack': 'Узор из шевронов',
    'Spiral': 'Спираль',
    'Triskele': 'Трискель',
    'Infinity': 'Бесконечность',
    'Taiji': 'Тайцзи',
    'Crosshair': 'Прицел',
    'Plus Badge': 'Значок с плюсом',
    'Cross Pattee': 'Расширенный крест',
    'Pyramid Eye': 'Глаз пирамиды',
    'Crescent': 'Полумесяц',
    'Crescent Star': 'Полумесяц со звездой',
    'Sun': 'Солнце',
    'Sun Rays': 'Лучи солнца',
    'Planet Ring': 'Планета с кольцом',
    'Flame': 'Пламя',
    'Fire Spirit': 'Огонёк',
    'Droplet': 'Капля',
    'Wave': 'Волна',
    'Snowflake': 'Снежинка',
    'Leaf': 'Лист',
    'Mushroom': 'Гриб',
    'Gem': 'Самоцвет',
    'Storm Cloud': 'Грозовая туча',
    'Raindrops': 'Капли дождя',
    'Tornado': 'Смерч',
    'Wind': 'Ветер',
    'Crown': 'Корона',
    'Key': 'Ключ',
    'Lock': 'Замок',
    'Anchor': 'Якорь',
    'Shield': 'Щит',
    'Sword': 'Меч',
    'Eye': 'Глаз',
    'Hourglass': 'Песочные часы',
    'Music Note': 'Нота',
    'Peace': 'Знак мира',
    'Arrow Up': 'Стрелка вверх',
    'Chevrons Rank': 'Шевроны звания',
    'Game Pad': 'Игровой контроллер',
    'Pixel Sword': 'Пиксельный меч',
    'Pixel Potion': 'Пиксельное зелье',
    'Alloy': 'Сплав',
    'Amethyst': 'Аметистовый',
    'Anthracite Grey': 'Антрацитовый',
    'Aquamarine': 'Аквамариновый',
    'Aruba': 'Аруба',
    'Ash': 'Пепельный',
    'Autumn': 'Осенний',
    'Azure': 'Лазурный',
    'Baby Pink': 'Нежно-розовый',
    'Banana': 'Банановый',
    'Basil': 'Базиликовый',
    'Beige': 'Бежевый',
    'Belize': 'Белиз',
    'Bellflower': 'Колокольчиковый',
    'Berry': 'Ягодный',
    'Bluebell': 'Голубой колокольчик',
    'Breeze': 'Бриз',
    'Cactus': 'Кактусовый',
    'Canary': 'Канареечный',
    'Cappuccino': 'Капучино',
    'Caramel': 'Карамельный',
    'Cerise': 'Вишнёво-розовый',
    'Cherry': 'Вишнёвый',
    'Chocolate': 'Шоколадный',
    'Chrome': 'Хром',
    'Cloudy': 'Облачный',
    'Coffee': 'Кофейный',
    'Colza Yellow': 'Рапсово-жёлтый',
    'Coral': 'Коралловый',
    'Crimson': 'Малиновый',
    'Dark Lime': 'Тёмно-лаймовый',
    'Dark Sea': 'Тёмно-морской',
    'Dark Turquoise': 'Тёмно-бирюзовый',
    'Desert Rose': 'Пустынная роза',
    'Elderberry': 'Бузинный',
    'Emerald': 'Изумрудный',
    'Evergreen': 'Вечнозелёный',
    'Forest': 'Лесной',
    'French Blue': 'Французский синий',
    'Gentian Blue': 'Горечавково-синий',
    'Ginger': 'Имбирный',
    'Gloss Black': 'Глянцевый чёрный',
    'Golden': 'Золотистый',
    'Graphite': 'Графитовый',
    'Grass Green': 'Травяной',
    'Heather Violet': 'Вересково-фиолетовый',
    'Honeydew': 'Дынный',
    'Hot Pink': 'Ярко-розовый',
    'Hunter': 'Охотничий',
    'Indigo': 'Индиго',
    'Ink': 'Чернильный',
    'Iris': 'Ирисовый',
    'Jade': 'Нефритовый',
    'Jeans': 'Джинсовый',
    'Jewel': 'Самоцветный',
    'Juniper': 'Можжевеловый',
    'Kiwi': 'Киви',
    'Lake': 'Озёрный',
    'Lemon': 'Лимонный',
    'Light Grey': 'Светло-серый',
    'Lilac': 'Сиреневый',
    'Lime': 'Лаймовый',
    'Magenta': 'Маджента',
    'Mahogany': 'Махагоновый',
    'Mallard': 'Утиный зелёный',
    'Mandarin': 'Мандариновый',
    'Marlin': 'Марлиновый',
    'Matte Black': 'Матовый чёрный',
    'Mauve': 'Лилово-розовый',
    'Merlot': 'Мерло',
    'Mint Green': 'Мятно-зелёный',
    'Mocha': 'Мокко',
    'Navy': 'Тёмно-синий',
    'Opal': 'Опаловый',
    'Peacock': 'Павлиний',
    'Pearl': 'Жемчужный',
    'Plumwine': 'Сливовое вино',
    'Powder': 'Пудровый',
    'Pumpkin': 'Тыквенный',
    'Pure Orange': 'Чисто-оранжевый',
    'Raindrop': 'Капельный',
    'Raspberry': 'Малиновый',
    'Rosequartz': 'Розовый кварц',
    'Rosewater': 'Розовая вода',
    'Saltwater': 'Морская вода',
    'Sand': 'Песочный',
    'Sea Foam': 'Морская пена',
    'Shell': 'Ракушечный',
    'Simply Taupe': 'Серо-коричневый',
    'Sky': 'Небесный',
    'Snow White': 'Белоснежный',
    'Spearmint': 'Мята колосистая',
    'Spruce': 'Еловый',
    'Steel': 'Стальной',
    'Sterling': 'Серебристый',
    'Taupe': 'Серо-коричневый',
    'Think Pink': 'Ярко-розовый',
    'Topaz': 'Топазовый',
    'Traffic Red': 'Сигнальный красный',
    'Truffle': 'Трюфельный',
    'Vanilla': 'Ванильный',
    'Viola': 'Фиалковый',
    'Water Blue': 'Водно-голубой',
    'Wild Rose': 'Дикая роза',
    'Woodland': 'Лесной',
    'Black Cherry': 'Чёрная вишня',
    'Cardinal': 'Кардинальский',
    'Carmine Red': 'Карминово-красный',
    'Grey': 'Серый',
    'Gun Metal': 'Металлический серый',
    'Ice': 'Ледяной',
    'Natural': 'Натуральный',
    'Paris Pink': 'Парижский розовый',
    'Sage': 'Шалфейный',
    'Scarlet': 'Алый',
    'Woodrose': 'Древесно-розовый',

  };
  var RUT = {
    "Next": "Далее", "Done": "Готово", "Close the tour": "Закрыть инструкцию", "New here? Take the quick tour.": "Впервые здесь? Пройди короткую инструкцию.",
    "Start the tour": "Начать инструкцию", "Language": "Язык", "Your protogen, live": "Твой персонаж в реальном времени",
    "Head, paws, tail": "Голова, лапы, хвост", "Everything you change shows up here. Tap the fur, an ear or the neck to pick that part.": "Все изменения появятся здесь. Нажми на мех, ухо или шею, чтобы выбрать эту часть.",
    "Switch the view here to design the paws and the tail.": "Переключай вид здесь, чтобы настроить лапы и хвост.",
    "Pick the fur and minky colors for head, paws and tail. The brush paints markings on the fur.": "Выбери цвета меха для головы, лап и хвоста. Кистью можно рисовать узоры на мехе.",
    "The color of the LEDs in the visor.": "Цвет светодиодов.",
    "Choose the 8 expressions of your protogen. You can also draw your own eyes, mouth and nose.": "Выбери выражение персонажа. Также можно нарисовать свои глаза, рот и нос.",
    "Add a crest, a fringe or earrings.": "Добавь гребень, чёлку или серьги.",
    "The shape of the fin behind the cheek. Its color is picked in step 01, zone E.": "Форма плавника за щекой. Его цвет выбирается в шаге 01, зона E.",
    "Pick a logo from the library or upload your own. Size and position are adjustable.": "Выбери логотип из библиотеки или загрузи свой. Размер и положение можно настроить.",
    "One image with every color and expression. Send it to us with your commission.": "На одном изображении собраны все цвета и выражения персонажа.",
    "Change the language here.": "Здесь можно изменить язык.",
    "Clears everything for a fresh protogen. Otherwise your draft stays saved on this device.": "Сбросит настройки персонажа. Иначе черновик останется на этом устройстве."
  };
  function tt(arr) {
    if (lang === "en") return arr[arr.length - 1];
    if (lang === "ru") return RUT[arr[arr.length - 1]] || RU[arr[arr.length - 1]] || arr[arr.length - 1];
    return arr[IDX[lang]];
  }

  /* ---------- translation of the React UI ---------- */
  var RULES = [
    [/^Next: (.+)$/, function (m) { return ({de:"Weiter: ",es:"Siguiente: ",pt:"Próximo: ",fr:"Suivant : ",it:"Avanti: ",ja:"次へ: ",ru:"Далее: "})[lang] + tr(m[1]); }],
    [/^Search (\d+) logos: paw, bolt, heart, letter A…$/, function (m) { return ({de:m[1]+" Logos durchsuchen: Pfote, Blitz, Herz, Buchstabe A…",es:"Busca entre "+m[1]+" logos: pata, rayo, corazón, letra A…",pt:"Busque em "+m[1]+" logos: pata, raio, coração, letra A…",fr:"Chercher parmi "+m[1]+" logos : patte, éclair, cœur, lettre A…",it:"Cerca tra "+m[1]+" loghi: zampa, fulmine, cuore, lettera A…",ja:m[1]+"個のロゴを検索: paw, bolt, heart, letter A…",ru:"Поиск среди "+m[1]+" логотипов: лапа, молния, сердце, буква А…"})[lang]; }],
    [/^(Library|Yours) · (\d+)$/, function (m) { return tr(m[1]) + " · " + m[2]; }],
    [/^Editing slot (\d+)$/, function (m) { return ({de:"Platz "+m[1]+" bearbeiten",es:"Editando hueco "+m[1],pt:"Editando espaço "+m[1],fr:"Modification de l'emplacement "+m[1],it:"Modifica slot "+m[1],ja:"スロット"+m[1]+"を編集中",ru:"Изменение ячейки "+m[1]})[lang]; }],
    [/^Save to slot (\d+)$/, function (m) { return ({de:"In Platz "+m[1]+" speichern",es:"Guardar en el hueco "+m[1],pt:"Salvar no espaço "+m[1],fr:"Enregistrer dans l'emplacement "+m[1],it:"Salva nello slot "+m[1],ja:"スロット"+m[1]+"に保存",ru:"Сохранить в ячейку "+m[1]})[lang]; }],
    [/^(\d+)\/8 slots$/, function (m) { return ({de:m[1]+"/8 Plätze",es:m[1]+"/8 huecos",pt:m[1]+"/8 espaços",fr:m[1]+"/8 emplacements",it:m[1]+"/8 slot",ja:m[1]+"/8 スロット",ru:m[1]+"/8 ячеек"})[lang]; }],
    [/^head in (\d+) colors?$/, function (m) { return ({de:"Kopf in "+m[1]+" Farbe(n)",es:"cabeza en "+m[1]+" color(es)",pt:"cabeça em "+m[1]+" cor(es)",fr:"tête en "+m[1]+" couleur(s)",it:"testa in "+m[1]+" colori",ja:"頭 "+m[1]+"色",ru:"голова: "+m[1]+" цвета"})[lang]; }],
    [/^paws in (\d+) colors?$/, function (m) { return ({de:"Pfoten in "+m[1]+" Farbe(n)",es:"patas en "+m[1]+" color(es)",pt:"patas em "+m[1]+" cor(es)",fr:"pattes en "+m[1]+" couleur(s)",it:"zampe in "+m[1]+" colori",ja:"手 "+m[1]+"色",ru:"лапы: "+m[1]+" цвета"})[lang]; }],
    [/^Logo size ·$/, function () { return ({de:"Logogröße ·",es:"Tamaño del logo ·",pt:"Tamanho do logo ·",fr:"Taille du logo ·",it:"Dimensione logo ·",ja:"ロゴのサイズ ·",ru:"Размер логотипа ·"})[lang]; }],
    [/^([A-F]), (Head|Outer ears|Ear fluff|Neck|Chassis|Inner ear): (.+)$/, function (m) { return m[1] + ", " + tr(m[2]) + ": " + tr(m[3]); }],
    [/^LED matrix, (\d+) rows by (\d+) columns$/, function (m) { return "LED-матрица: " + m[1] + " строк, " + m[2] + " столбцов"; }],
    [/^Row (\d+), column (\d+), (on|off)$/, function (m) { return "Строка " + m[1] + ", столбец " + m[2] + ", светодиод " + (m[3] === "on" ? "включён" : "выключен"); }],
    [/^Remove color (\d+)$/, function (m) { return "Удалить цвет " + m[1]; }],
    [/^(Edit|Delete) (.+)$/, function (m) { return (m[1] === "Edit" ? "Изменить " : "Удалить ") + tr(m[2]); }],
    [/^(.+) style$/, function (m) { return "Стиль «" + tr(m[1]) + "»"; }],
    [/^(\d+) color$/, function (m) { var n = Number(m[1]); return m[1] + " " + (n % 10 === 1 && n % 100 !== 11 ? "цвет" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "цвета" : "цветов"); }],
    [/^Tap a part to color it ·$/, function () { return tr("Tap a part to color it") + " ·"; }]
  ];
  function tr(s) {
    if (lang === "en" || !s) return s;
    var lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], core = s.trim();
    if (!core) return s;
    if (lang === "ru") {
      var ruCore = core.replace(/\s+\.$/, "。");
      if (Object.prototype.hasOwnProperty.call(RU, ruCore)) return lead + RU[ruCore] + trail;
      if (core.indexOf("プレビューのパーツをタップするか") === 0) {
        var pawHint = core.indexOf("パーツごとに色を付けられます") >= 0;
        return lead + RU[pawHint
          ? "プレビューのパーツをタップするか、ここで選びます。パーツごとに色を付けられます。爪・肉球・袖口は短く柔らかい生地のミンキー、手は毛です。"
          : "プレビューのパーツをタップするか、ここで選びます。Eは毛とバイザーの間のシャーシ、Fは内耳（毛またはミンキー）です。"] + trail;
      }
    }
    var d = D[core];
    if (d) return lead + (lang === "ru" ? d[d.length - 1] : d[IDX[lang]]) + trail;
    for (var i = 0; i < RULES.length; i++) { var m = core.match(RULES[i][0]); if (m) return lead + RULES[i][1](m) + trail; }
    if (core.indexOf(" · ") > 0) {
      var parts = core.split(" · "), changed = false;
      parts = parts.map(function (p) { var x = tr(p); if (x !== p) changed = true; return x; });
      if (changed) return lead + parts.join(" · ") + trail;
    }
    return s;
  }
  var ORIG = new WeakMap(), SET = new WeakMap(), AORIG = new WeakMap();
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];
  function skip(el) { return !el || el.closest("[data-pds-notr],script,style,textarea"); }
  function doText(n) {
    var raw = n.nodeValue;
    if (raw && raw.indexOf("プレビューのパーツをタップするか") >= 0) {
      var isPawHint = raw.indexOf("パーツごとに色を付けられます") >= 0;
      var translatedHint = isPawHint
        ? "Нажми на нужную часть лапы в предпросмотре или выбери её здесь. Для каждой части можно задать свой цвет. Когти, подушечки и манжеты покрыты мягкой тканью минки, лапы — мехом."
        : "Нажми на нужную часть персонажа в предпросмотре или выбери её здесь. E — шасси между мехом и визором, F — внутренняя часть уха из меха или минки.";
      ORIG.set(n, raw); SET.set(n, translatedHint); n.nodeValue = translatedHint;
      return;
    }
    if (skip(n.parentElement)) return;
    var cur = n.nodeValue;
    if (SET.get(n) !== cur) ORIG.set(n, cur);
    var o = ORIG.get(n), v = tr(o);
    if (v !== cur) { SET.set(n, v); n.nodeValue = v; } else SET.set(n, cur);
  }
  function doAttrs(el) {
    if (skip(el)) return;
    var store = AORIG.get(el); if (!store) { store = {}; AORIG.set(el, store); }
    ATTRS.forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      if (el.getAttribute("data-pds") === "openref") return;
      var cur = el.getAttribute(a), rec = store[a];
      if (!rec || rec.set !== cur) rec = store[a] = { orig: cur, set: null };
      var v = tr(rec.orig);
      rec.set = v; if (v !== cur) el.setAttribute(a, v);
    });
  }
  function walk(root) {
    if (root.nodeType === 3) return doText(root);
    if (root.nodeType !== 1) return;
    doAttrs(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) doText(n); else doAttrs(n); }
    var buttons = [];
    if (root.matches("button")) buttons.push(root);
    buttons = buttons.concat(Array.prototype.slice.call(root.querySelectorAll("button")));
    buttons.forEach(function (b) {
      var label = b.textContent.trim();
      if (label === "Upload" || label === "Загрузить" || label === "Choose file" || label === "Выбрать файл" || label === "Replace file" || label === "Заменить файл" || label === "Download your ref" || label === "Скачать реф-лист" || label === "Скачать лист персонажа") b.style.display = "none";
    });
  }
  var matrixType = "max7219";
  try { var requestedMatrix = new URLSearchParams(location.search).get("matrix"); matrixType = (requestedMatrix === "hub75" || requestedMatrix === "max7219") ? requestedMatrix : (localStorage.getItem("pds-matrix-type") || "max7219"); } catch (e) {}
  if (matrixType !== "hub75") matrixType = "max7219";
  window.pdsMatrixType = matrixType;

  function syncMatrixPreview() {
    window.pdsMatrixType = matrixType;
    var selected = document.querySelector('[data-pds-step="2"] [id="step-2-panel"] > div:not(#pds-matrix-selector) button[aria-pressed="true"]');
    if (selected) selected.click();
  }
  function ensureMatrixSelector() {
    var panel = document.querySelector('[data-pds-step="2"] [id="step-2-panel"]');
    if (!panel || panel.querySelector("#pds-matrix-selector")) return;
    var wrap = document.createElement("div");
    wrap.id = "pds-matrix-selector"; wrap.setAttribute("data-pds-notr", "");
    wrap.innerHTML = '<div class="pds-matrix-heading">Тип матрицы</div><div class="pds-matrix-options" role="group" aria-label="Тип матрицы"><button type="button" data-matrix="max7219" aria-pressed="false">MAX7219</button><button type="button" data-matrix="hub75" aria-pressed="false">HUB75</button></div><p class="pds-matrix-note">MAX7219: глаза — 2 матрицы 8×8, рот — 4, нос — 1. HUB75: цельная панель 64×32. Элементы на панели можно перетаскивать.</p>';
    wrap.querySelectorAll("[data-matrix]").forEach(function (button) {
      button.addEventListener("click", function () {
        matrixType = button.getAttribute("data-matrix");
        try { localStorage.setItem("pds-matrix-type", matrixType); } catch (e) {}
        wrap.querySelectorAll("[data-matrix]").forEach(function (b) { b.setAttribute("aria-pressed", String(b === button)); });
        syncMatrixPreview();
      });
    });
    panel.insertBefore(wrap, panel.firstChild);
    wrap.querySelector('[data-matrix="' + matrixType + '"]').setAttribute("aria-pressed", "true");
  }
  var busy = false;
  var mo = new MutationObserver(function (list) {
    if (busy) return; busy = true;
    try {
      list.forEach(function (r) {
        if (r.type === "characterData") doText(r.target);
        else if (r.type === "attributes") doAttrs(r.target);
        else r.addedNodes.forEach(walk);
      });
    } finally { busy = false; }
    ensureMatrixSelector();
  });

  /* ---------- styles ---------- */
  var css = document.createElement("style");
  css.textContent = [
    ".hud-corner{display:none!important}",
    "#pds-matrix-selector{border:1px solid var(--line,#263044);border-radius:14px;padding:12px;background:var(--soft,rgba(255,255,255,.025))}",
    "#pds-matrix-selector .pds-matrix-heading{font-size:13px;font-weight:600;margin-bottom:9px}",
    "#pds-matrix-selector .pds-matrix-options{display:grid;grid-template-columns:1fr 1fr;gap:8px}",
    "#pds-matrix-selector button{min-height:42px;border:1px solid var(--line,#263044);border-radius:10px;background:transparent;color:inherit;font:inherit;font-size:13px;cursor:pointer;transition:background .15s,border-color .15s,box-shadow .15s}",
    "#pds-matrix-selector button[aria-pressed=true]{border-color:var(--led,#338bff);background:rgba(38,120,255,.14);box-shadow:0 0 14px rgba(38,120,255,.18)}",
    "#pds-matrix-selector button:focus-visible{outline:2px solid var(--led,#338bff);outline-offset:2px}",
    "#pds-matrix-selector .pds-matrix-note{margin:8px 0 0;color:var(--text-mute,#98a3b8);font-size:12px;line-height:1.55}",
    "[data-pds=openref]{display:none!important}",
    "@media (min-width:1024px){html.pds-mod [data-pds=openref]{display:inline-flex!important}}",
    '[data-pds="download"],[data-pds="openref"]{display:none!important}',
    "#pds-lang{position:relative}",
    "#pds-lang>button{display:inline-flex;align-items:center;gap:6px}",
    "#pds-lang ul{position:absolute;right:0;top:calc(100% + 6px);z-index:60;margin:0;padding:6px;list-style:none;min-width:160px;border-radius:14px;background:var(--bg2,#0d1220);border:1px solid var(--line-strong,rgba(255,255,255,.18));box-shadow:0 20px 50px rgba(0,0,0,.45)}",
    "#pds-lang li button{width:100%;text-align:left;padding:9px 12px;border-radius:9px;font-size:14px;background:none;border:0;color:inherit;cursor:pointer;min-height:40px}",
    "#pds-lang li button:hover,#pds-lang li button[aria-current=true]{background:var(--soft,rgba(255,255,255,.08))}",
    ".pds-pulse{position:relative}",
    ".pds-pulse::after{content:'';position:absolute;inset:-4px;border-radius:14px;border:2px solid var(--led,#2f7dff);animation:pdsPulse 1.6s ease-out infinite;pointer-events:none}",
    "@keyframes pdsPulse{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(1.18)}}",
    "#pds-tour-ring{position:fixed;z-index:9998;border-radius:16px;box-shadow:0 0 0 2px var(--led,#2f7dff),0 0 0 9999px rgba(2,4,10,.55);pointer-events:none;transition:all .25s ease}",
    ".pds-bubble{position:fixed;z-index:9999;max-width:320px;width:calc(100vw - 32px);padding:16px 16px 14px;border-radius:16px;background:var(--bg2,#0d1220);color:var(--ink,#e8ecf4);border:1px solid var(--line-strong,rgba(255,255,255,.18));box-shadow:0 24px 60px rgba(0,0,0,.5);font:14px/1.5 inherit}",
    ".pds-bubble h3{margin:0 28px 4px 0;font-size:16px;font-weight:700}",
    ".pds-bubble p{margin:0 0 12px;color:var(--mute,#aab2c4);font-size:14px}",
    ".pds-bubble .row{display:flex;align-items:center;justify-content:space-between;gap:10px}",
    ".pds-bubble .count{font-size:12px;color:var(--faint,#7a8296);font-variant-numeric:tabular-nums}",
    ".pds-bubble .nx{min-height:40px;padding:0 16px;border-radius:10px;border:0;background:var(--led,#2f7dff);color:#fff;font-weight:600;cursor:pointer}",
    ".pds-bubble .x{position:absolute;top:8px;right:8px;width:36px;height:36px;border-radius:10px;border:0;background:none;color:inherit;font-size:20px;cursor:pointer}",
    ".pds-bubble .x:hover{background:var(--soft,rgba(255,255,255,.08))}",
    "@media (prefers-reduced-motion:reduce){.pds-pulse::after{animation:none}#pds-tour-ring{transition:none}}"
  ].join("\n");
  document.head.appendChild(css);

  /* ---------- modifier keys reveal "Open a ref" (desktop only) ---------- */
  var modT;
  function modOn() { clearTimeout(modT); document.documentElement.classList.add("pds-mod"); }
  function modOff(delay) { clearTimeout(modT); modT = setTimeout(function () { var b = document.querySelector("[data-pds=openref]"); if (b && b.matches(":hover")) return modOff(1500); document.documentElement.classList.remove("pds-mod"); }, delay); }
  addEventListener("keydown", function (e) { if (["Shift", "Control", "Alt", "Meta"].indexOf(e.key) >= 0) modOn(); });
  addEventListener("keyup", function (e) { if (["Shift", "Control", "Alt", "Meta"].indexOf(e.key) >= 0) modOff(5000); });

  /* ---------- language menu ---------- */
  function buildLang() {
    var host = document.querySelector('[data-pds="header-actions"]');
    var help = document.querySelector('[data-pds="help"]');
    if (!host || !help || document.getElementById("pds-lang")) return;
    var wrap = document.createElement("div");
    wrap.id = "pds-lang"; wrap.setAttribute("data-pds", "lang"); wrap.setAttribute("data-pds-notr", "");
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = help.className.replace(/max-sm:!w-8|max-sm:!p-0/g, "");
    btn.setAttribute("aria-haspopup", "true"); btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10" cy="10" r="7.4"/><path d="M2.8 10h14.4M10 2.6c2.2 2.2 2.2 12.6 0 14.8M10 2.6c-2.2 2.2-2.2 12.6 0 14.8"/></svg><span></span>';
    var ul = document.createElement("ul"); ul.hidden = true; ul.setAttribute("role", "menu");
    LANGS.forEach(function (l) {
      var li = document.createElement("li"), b = document.createElement("button");
      b.type = "button"; b.setAttribute("role", "menuitem"); b.setAttribute("lang", l[0]); b.textContent = l[1];
      b.addEventListener("click", function () { setLang(l[0]); ul.hidden = true; btn.setAttribute("aria-expanded", "false"); });
      li.appendChild(b); ul.appendChild(li);
    });
    btn.addEventListener("click", function (e) { e.stopPropagation(); ul.hidden = !ul.hidden; btn.setAttribute("aria-expanded", String(!ul.hidden)); });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) { ul.hidden = true; btn.setAttribute("aria-expanded", "false"); } });
    wrap.appendChild(btn); wrap.appendChild(ul);
    host.insertBefore(wrap, help);
    paintLang();
  }
  function paintLang() {
    var w = document.getElementById("pds-lang"); if (!w) return;
    w.querySelector("button span").textContent = lang.toUpperCase();
    w.querySelector("button").setAttribute("aria-label", tt(T.lang));
    w.querySelectorAll("li button").forEach(function (b) { b.setAttribute("aria-current", String(b.getAttribute("lang") === lang)); });
  }
  function setLang(l) {
    lang = l; try { localStorage.setItem("pds-lang", l); } catch (e) {}
    document.documentElement.lang = l;
    busy = true; try { walk(document.getElementById("root")); } finally { busy = false; }
    paintLang(); paintHint(); if (cur >= 0) show(cur);
  }

  /* ---------- tour ---------- */
  var cur = -1, ring, bub;
  function visibleSteps() { return STEPS.filter(function (s) { var el = document.querySelector(s.sel); if (!el) return false; var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; }); }
  function endTour() { cur = -1; if (ring) ring.remove(); if (bub) bub.remove(); ring = bub = null; removeEventListener("resize", reflow); removeEventListener("scroll", reflow, true); }
  function show(i) {
    var steps = visibleSteps(); if (i >= steps.length) return endTour();
    cur = i; var s = steps[i], el = document.querySelector(s.sel);
    var rr = el.getBoundingClientRect(); if (rr.top < 60 || rr.bottom > innerHeight - 20) el.scrollIntoView({ block: "center", inline: "nearest" });
    if (!ring) { ring = document.createElement("div"); ring.id = "pds-tour-ring"; document.body.appendChild(ring); }
    if (!bub) {
      bub = document.createElement("div"); bub.className = "pds-bubble"; bub.setAttribute("role", "dialog"); bub.setAttribute("data-pds-notr", "");
      document.body.appendChild(bub);
      addEventListener("resize", reflow); addEventListener("scroll", reflow, true);
    }
    var last = i === steps.length - 1;
    bub.innerHTML = '<button class="x" type="button"></button><h3></h3><p></p><div class="row"><span class="count"></span><button class="nx" type="button"></button></div>';
    bub.querySelector(".x").textContent = "×"; bub.querySelector(".x").setAttribute("aria-label", tt(T.close));
    bub.querySelector("h3").textContent = tt(s.t); bub.querySelector("p").textContent = tt(s.x);
    bub.querySelector(".count").textContent = (i + 1) + " / " + steps.length;
    var nx = bub.querySelector(".nx"); nx.textContent = last ? tt(T.done) : tt(T.next);
    nx.onclick = function () { last ? endTour() : show(i + 1); };
    bub.querySelector(".x").onclick = endTour;
    bub.setAttribute("aria-label", tt(s.t));
    reflow(); nx.focus({ preventScroll: true });
  }
  function reflow() {
    if (cur < 0 || !bub) return;
    var steps = visibleSteps(), s = steps[cur]; if (!s) return endTour();
    var el = document.querySelector(s.sel), r = el.getBoundingClientRect(), pad = 6;
    ring.style.left = (r.left - pad) + "px"; ring.style.top = (r.top - pad) + "px";
    ring.style.width = (r.width + 2 * pad) + "px"; ring.style.height = (r.height + 2 * pad) + "px";
    var bw = bub.offsetWidth, bh = bub.offsetHeight, vw = innerWidth, vh = innerHeight, g = 14, x, y;
    if (r.right + g + bw < vw) { x = r.right + g; y = r.top; }
    else if (r.left - g - bw > 0) { x = r.left - g - bw; y = r.top; }
    else if (r.bottom + g + bh < vh) { x = r.left; y = r.bottom + g; }
    else { x = r.left; y = r.top - g - bh; }
    if (r.height > vh * 0.6) y = Math.max(16, Math.min(vh - bh - 16, r.top + 40));
    bub.style.left = Math.max(16, Math.min(vw - bw - 16, x)) + "px";
    bub.style.top = Math.max(16, Math.min(vh - bh - 16, y)) + "px";
  }
  addEventListener("keydown", function (e) {
    if (cur < 0) return;
    if (e.key === "Escape") endTour();
    else if (e.key === "ArrowRight") show(cur + 1);
    else if (e.key === "ArrowLeft" && cur > 0) show(cur - 1);
  });
  window.__pdsTour = { start: function () { seen(); hideHint(); show(0); }, end: endTour };

  /* first visit: point at "How it works" */
  var hint;
  function seen() { try { localStorage.setItem("pds-tour-seen", "1"); } catch (e) {} }
  function isSeen() { try { return localStorage.getItem("pds-tour-seen") === "1"; } catch (e) { return true; } }
  function hideHint() { var h = document.querySelector('[data-pds="help"]'); if (h) h.classList.remove("pds-pulse"); if (hint) { hint.remove(); hint = null; } }
  function paintHint() {
    if (!hint) return;
    hint.querySelector("p").textContent = tt(T.hint);
    hint.querySelector(".nx").textContent = tt(T.start);
    hint.querySelector(".x").setAttribute("aria-label", tt(T.close));
  }
  function showHint() {
    var h = document.querySelector('[data-pds="help"]'); if (!h || isSeen()) return;
    h.classList.add("pds-pulse");
    hint = document.createElement("div"); hint.className = "pds-bubble"; hint.setAttribute("data-pds-notr", ""); hint.style.maxWidth = "260px";
    hint.innerHTML = '<button class="x" type="button">×</button><p style="margin:0 28px 10px 0;color:inherit"></p><div class="row" style="justify-content:flex-end"><button class="nx" type="button"></button></div>';
    document.body.appendChild(hint); paintHint();
    hint.querySelector(".nx").onclick = function () { window.__pdsTour.start(); };
    hint.querySelector(".x").onclick = function () { seen(); hideHint(); };
    var place = function () { if (!hint) return; var r = h.getBoundingClientRect(); hint.style.top = (r.bottom + 12) + "px"; hint.style.left = Math.max(16, Math.min(innerWidth - hint.offsetWidth - 16, r.right - hint.offsetWidth)) + "px"; };
    place(); addEventListener("resize", place);
  }

  /* ---------- boot ---------- */
  function boot() {
    var root = document.getElementById("root");
    if (!root || !document.querySelector('[data-pds="header-actions"]')) return setTimeout(boot, 120);
    document.documentElement.lang = lang;
    busy = true; try { walk(root); } finally { busy = false; }
    ensureMatrixSelector();
    ensureMatrixSelector();
    mo.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    setTimeout(showHint, 900);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();

