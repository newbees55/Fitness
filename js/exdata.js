/* FITNESS OS V2 — exercise database (bilingual EN / BM)
 * Each exercise belongs to a movement PATTERN that carries the detailed technique text
 * (start position, steps, breathing, mistakes, safety). Exercises add their own name,
 * muscles, equipment, prescription and a specific coaching note.
 */
(function (G) {
  'use strict';
  const FOS = (G.FOS = G.FOS || {});

  const MUSCLES = {
    chest: { g: 'upper', en: 'Chest', ms: 'Dada', fn: ['Pushes the arms forward and across the body (pressing and hugging movements).', 'Menolak lengan ke depan dan merentasi badan (gerakan tekan dan peluk).'] },
    upper_chest: { g: 'upper', en: 'Upper chest', ms: 'Dada atas', fn: ['Upper fibres of the pec: pushes the arms up and forward, e.g. incline pressing.', 'Serat atas otot dada: menolak lengan ke atas dan ke depan, cth. tekan condong.'] },
    back: { g: 'upper', en: 'Mid back', ms: 'Belakang tengah', fn: ['Rhomboids and mid traps pull the shoulder blades together and hold posture.', 'Rhomboid dan trapezius tengah menarik tulang belikat rapat dan menjaga postur.'] },
    lats: { g: 'upper', en: 'Lats', ms: 'Latissimus', fn: ['Pull the arms down and back (pull-ups, pulldowns, rows) and widen the back.', 'Menarik lengan ke bawah dan ke belakang (tarik tubi, pulldown, dayung) dan melebarkan belakang.'] },
    traps: { g: 'upper', en: 'Traps', ms: 'Trapezius', fn: ['Lift and rotate the shoulder blades; support the neck and upper back.', 'Mengangkat dan memutar tulang belikat; menyokong leher dan belakang atas.'] },
    shoulders: { g: 'upper', en: 'Shoulders', ms: 'Bahu', fn: ['Deltoids raise the arm forward, sideways and backward; key for overhead pressing.', 'Deltoid mengangkat lengan ke depan, sisi dan belakang; penting untuk tekan atas kepala.'] },
    biceps: { g: 'upper', en: 'Biceps', ms: 'Bisep', fn: ['Bend the elbow and rotate the forearm palm-up.', 'Membengkokkan siku dan memutar lengan bawah ke atas.'] },
    triceps: { g: 'upper', en: 'Triceps', ms: 'Trisep', fn: ['Straighten the elbow; assist every pressing movement.', 'Meluruskan siku; membantu semua gerakan tekan.'] },
    forearms: { g: 'upper', en: 'Forearms', ms: 'Lengan bawah', fn: ['Grip and wrist movement; limit how long you can hold heavy weights.', 'Genggaman dan pergerakan pergelangan tangan; menghadkan tempoh memegang beban berat.'] },
    quads: { g: 'lower', en: 'Quadriceps', ms: 'Kuadrisep', fn: ['Straighten the knee and flex the hip; drive squats, lunges and leg presses.', 'Meluruskan lutut dan melenturkan pinggul; menggerakkan skuat, lunge dan leg press.'] },
    hamstrings: { g: 'lower', en: 'Hamstrings', ms: 'Hamstring', fn: ['Bend the knee and extend the hip; protect the knee and power hinges.', 'Membengkokkan lutut dan meluruskan pinggul; melindungi lutut dan menggerakkan hinge.'] },
    glutes: { g: 'lower', en: 'Glutes', ms: 'Glut (punggung)', fn: ['Extend and rotate the hip; the strongest driver of squats, hinges and sprinting.', 'Meluruskan dan memutar pinggul; penggerak terkuat skuat, hinge dan larian pecut.'] },
    calves: { g: 'lower', en: 'Calves', ms: 'Betis', fn: ['Point the foot down (plantar flexion); needed for walking, running and jumping.', 'Menunjuk kaki ke bawah; diperlukan untuk berjalan, berlari dan melompat.'] },
    hips: { g: 'lower', en: 'Hip muscles', ms: 'Otot pinggul', fn: ['Hip flexors and abductors lift the leg forward and out to the side and stabilise the pelvis.', 'Fleksor dan abduktor pinggul mengangkat kaki ke depan dan sisi serta menstabilkan pelvis.'] },
    abs: { g: 'core', en: 'Abs', ms: 'Otot perut', fn: ['Flex the spine and brace the trunk against extension.', 'Melenturkan tulang belakang dan mengetatkan batang tubuh.'] },
    obliques: { g: 'core', en: 'Obliques', ms: 'Oblik', fn: ['Rotate and side-bend the trunk; resist unwanted twisting.', 'Memutar dan membengkok sisi batang tubuh; menahan putaran yang tidak diingini.'] },
    lower_back: { g: 'core', en: 'Lower back', ms: 'Belakang bawah', fn: ['Spinal erectors keep the spine neutral and extend the trunk.', 'Erektor tulang belakang mengekalkan tulang belakang neutral dan meluruskan batang tubuh.'] },
    full_body: { g: 'other', en: 'Full body', ms: 'Seluruh badan', fn: ['Movements that load many muscle groups at once.', 'Gerakan yang membebankan banyak kumpulan otot serentak.'] },
    cardio: { g: 'other', en: 'Cardio', ms: 'Kardio', fn: ['Raises heart rate and builds aerobic fitness.', 'Meningkatkan kadar denyutan jantung dan membina stamina aerobik.'] },
    mobility: { g: 'other', en: 'Mobility', ms: 'Mobiliti', fn: ['Active movement through joint range to prepare the body.', 'Pergerakan aktif merentasi julat sendi untuk menyediakan badan.'] },
    stretching: { g: 'other', en: 'Stretching', ms: 'Regangan', fn: ['Held positions that lengthen muscles and improve flexibility.', 'Posisi ditahan untuk memanjangkan otot dan meningkatkan kelenturan.'] }
  };
  const GROUPS = { upper: ['chest', 'upper_chest', 'back', 'lats', 'traps', 'shoulders', 'biceps', 'triceps', 'forearms'], lower: ['quads', 'hamstrings', 'glutes', 'calves', 'hips'], core: ['abs', 'obliques', 'lower_back'], other: ['full_body', 'cardio', 'mobility', 'stretching'] };
  const GROUP_NAMES = { upper: ['Upper body', 'Badan atas'], lower: ['Lower body', 'Badan bawah'], core: ['Core', 'Teras'], other: ['Other', 'Lain-lain'] };

  const EQUIPMENT = {
    dumbbell: ['Dumbbells', 'Dumbbell'], barbell: ['Barbell', 'Barbell'], plates: ['Weight plates', 'Plat berat'], bench: ['Adjustable bench', 'Bangku laras'],
    cable: ['Cable machine', 'Mesin kabel'], treadmill: ['Treadmill', 'Treadmill'], bike: ['Exercise bike', 'Basikal senaman'], kettlebell: ['Kettlebell', 'Kettlebell'],
    legmachine: ['Leg machine', 'Mesin kaki'], pullup: ['Pull-up bar', 'Palang tarik tubi'], bodyweight: ['Bodyweight', 'Berat badan']
  };

  /* ---------- Movement patterns (bilingual technique text) ---------- */
  const PAT = {};
  const pat = (k, o) => (PAT[k] = o);
  pat('press', {
    instr: ['A horizontal pressing movement that builds the chest, front shoulders and triceps.', 'Gerakan tekan mendatar yang membina dada, bahu depan dan trisep.'],
    start: ['Lie back on the bench with feet flat, shoulder blades pulled together and down, weight held over the chest with arms straight.', 'Baring di bangku dengan kaki rata, tulang belikat dirapatkan dan ke bawah, beban dipegang di atas dada dengan lengan lurus.'],
    steps: [['Lower the weight under control to the mid-chest, elbows about 45–60° from the torso.', 'Turunkan beban dengan terkawal ke tengah dada, siku sekitar 45–60° dari badan.'], ['Pause briefly without bouncing.', 'Berhenti seketika tanpa melantun.'], ['Press up and slightly inward until arms are straight, keeping shoulder blades pinned.', 'Tolak ke atas dan sedikit ke dalam sehingga lengan lurus, tulang belikat kekal rapat.']],
    breath: ['Breathe in on the way down, brace, breathe out as you press.', 'Tarik nafas semasa turun, ketatkan perut, hembus nafas semasa menolak.'],
    mistakes: [['Flaring elbows to 90° and stressing the shoulders.', 'Siku terbuka 90° dan menekan bahu.'], ['Bouncing the weight off the chest or lifting the hips.', 'Melantunkan beban dari dada atau mengangkat pinggul.']],
    safety: ['Use a spotter or safety arms with heavy barbell work; never press with a loose, unstable load.', 'Gunakan pengawas atau penahan keselamatan untuk barbell berat; jangan menolak beban longgar yang tidak stabil.']
  });
  pat('fly', {
    instr: ['An isolation movement that stretches and squeezes the chest through a wide arc.', 'Gerakan pengasingan yang meregang dan memerah otot dada melalui lengkungan luas.'],
    start: ['Arms extended over the chest (or handles at chest height for cable) with a slight bend in the elbows.', 'Lengan lurus di atas dada (atau pemegang setinggi dada untuk kabel) dengan siku sedikit bengkok.'],
    steps: [['Open the arms in a wide arc until you feel a deep stretch across the chest.', 'Buka lengan dalam lengkungan luas sehingga terasa regangan dalam di dada.'], ['Keep the elbow angle fixed – do not turn it into a press.', 'Kekalkan sudut siku – jangan jadikan ia gerakan tekan.'], ['Squeeze the chest to bring the arms back together.', 'Perah otot dada untuk menyatukan lengan semula.']],
    breath: ['Inhale while opening, exhale while closing.', 'Tarik nafas semasa membuka, hembus semasa menutup.'],
    mistakes: [['Going too heavy and bending the elbows into a press.', 'Terlalu berat lalu siku bengkok menjadi tekan.'], ['Dropping the arms far below shoulder level.', 'Menurunkan lengan jauh di bawah paras bahu.']],
    safety: ['Stop the stretch where it is comfortable; excessive depth strains the front of the shoulder.', 'Berhenti pada regangan yang selesa; terlalu dalam membebankan bahu depan.']
  });
  pat('pushup', {
    instr: ['A bodyweight press that trains the chest, shoulders, triceps and trunk stability.', 'Tekanan berat badan yang melatih dada, bahu, trisep dan kestabilan batang tubuh.'],
    start: ['Hands slightly wider than shoulders, body in a straight line from head to heels, abs and glutes tight.', 'Tangan sedikit lebih lebar dari bahu, badan lurus dari kepala ke tumit, perut dan punggung diketatkan.'],
    steps: [['Lower the chest toward the floor with elbows about 45° from the body.', 'Turunkan dada ke arah lantai dengan siku sekitar 45° dari badan.'], ['Stop just above the floor without sagging the hips.', 'Berhenti sedikit di atas lantai tanpa melorotkan pinggul.'], ['Push the floor away until arms are straight.', 'Tolak lantai sehingga lengan lurus.']],
    breath: ['Inhale down, exhale up.', 'Tarik nafas ke bawah, hembus ke atas.'],
    mistakes: [['Sagging lower back or piking hips.', 'Belakang bawah melorot atau pinggul terangkat.'], ['Half repetitions with little range.', 'Ulangan separuh dengan julat kecil.']],
    safety: ['Raise your hands on a bench if you cannot keep a straight body line.', 'Naikkan tangan ke bangku jika tidak dapat mengekalkan badan lurus.']
  });
  pat('pulldown', {
    instr: ['A vertical pull that targets the lats and builds back width.', 'Tarikan menegak yang menyasarkan lat dan membina kelebaran belakang.'],
    start: ['Sit with thighs secured under the pad, grip the bar slightly wider than shoulders, arms extended overhead, chest tall.', 'Duduk dengan peha di bawah pad, pegang palang sedikit lebih lebar dari bahu, lengan lurus ke atas, dada tegak.'],
    steps: [['Start by pulling the shoulders down, then drive the elbows toward your ribs.', 'Mulakan dengan menarik bahu ke bawah, kemudian tolak siku ke arah rusuk.'], ['Bring the bar to the upper chest without swinging.', 'Bawa palang ke dada atas tanpa berayun.'], ['Return slowly until arms are fully extended and the lats stretch.', 'Kembali perlahan sehingga lengan lurus penuh dan lat teregang.']],
    breath: ['Exhale as you pull, inhale on the controlled return.', 'Hembus nafas semasa menarik, tarik nafas semasa kembali terkawal.'],
    mistakes: [['Leaning far back and using momentum.', 'Bersandar jauh ke belakang dan menggunakan momentum.'], ['Pulling the bar behind the neck.', 'Menarik palang ke belakang leher.']],
    safety: ['Always pull to the front of the body; avoid behind-the-neck variations.', 'Sentiasa tarik ke hadapan badan; elakkan variasi di belakang leher.']
  });
  pat('pullup', {
    instr: ['A bodyweight vertical pull for lats, upper back and biceps.', 'Tarikan menegak berat badan untuk lat, belakang atas dan bisep.'],
    start: ['Hang from the bar with arms straight, shoulders pulled down away from the ears, legs slightly bent behind you.', 'Bergantung pada palang dengan lengan lurus, bahu ditarik ke bawah jauh dari telinga, kaki sedikit bengkok ke belakang.'],
    steps: [['Pull the elbows down and back until the chin clears the bar.', 'Tarik siku ke bawah dan belakang sehingga dagu melepasi palang.'], ['Pause for a moment with the chest toward the bar.', 'Berhenti seketika dengan dada ke arah palang.'], ['Lower slowly (2–3 seconds) to a full hang.', 'Turun perlahan (2–3 saat) ke gantungan penuh.']],
    breath: ['Exhale as you pull up, inhale as you lower.', 'Hembus nafas semasa naik, tarik nafas semasa turun.'],
    mistakes: [['Kipping or swinging for momentum.', 'Berayun untuk momentum.'], ['Not lowering to a full hang.', 'Tidak turun ke gantungan penuh.']],
    safety: ['Build up with slow negatives if you cannot yet do a full repetition. Stop if you feel sharp shoulder or elbow pain.', 'Bina kekuatan dengan negatif perlahan jika belum boleh melakukan satu ulangan penuh. Berhenti jika terasa sakit tajam di bahu atau siku.']
  });
  pat('row', {
    instr: ['A horizontal pull that builds the lats, mid back and biceps.', 'Tarikan mendatar yang membina lat, belakang tengah dan bisep.'],
    start: ['Hinge at the hips with a flat back and soft knees, torso roughly 30–45° from horizontal, weight hanging below the shoulders.', 'Condong dari pinggul dengan belakang rata dan lutut lembut, badan sekitar 30–45° dari mendatar, beban tergantung di bawah bahu.'],
    steps: [['Pull the elbows back and up toward the hips, squeezing the shoulder blades.', 'Tarik siku ke belakang dan atas ke arah pinggul, perah tulang belikat.'], ['Keep the torso still – no jerking.', 'Kekalkan badan tidak bergerak – jangan menyentak.'], ['Lower under control until the arms are straight.', 'Turun terkawal sehingga lengan lurus.']],
    breath: ['Exhale as you row, inhale as you lower.', 'Hembus nafas semasa menarik, tarik nafas semasa turun.'],
    mistakes: [['Rounding the lower back.', 'Membulatkan belakang bawah.'], ['Standing up with each rep to heave the weight.', 'Berdiri tegak setiap ulangan untuk menghayun beban.']],
    safety: ['Keep the spine neutral; lighten the load if the back starts to round.', 'Kekalkan tulang belakang neutral; kurangkan beban jika belakang mula membulat.']
  });
  pat('cable_row', {
    instr: ['A seated horizontal pull for the mid back and lats with constant cable tension.', 'Tarikan mendatar duduk untuk belakang tengah dan lat dengan ketegangan kabel berterusan.'],
    start: ['Sit tall with feet on the platform, knees soft, arms extended holding the handle, chest up.', 'Duduk tegak dengan kaki di platform, lutut lembut, lengan lurus memegang pemegang, dada ke atas.'],
    steps: [['Pull the handle to the lower ribs, leading with the elbows.', 'Tarik pemegang ke rusuk bawah, dengan siku mendahului.'], ['Squeeze the shoulder blades together for a moment.', 'Perah tulang belikat bersama seketika.'], ['Let the arms extend slowly while keeping the back flat.', 'Biarkan lengan lurus perlahan sambil belakang kekal rata.']],
    breath: ['Exhale as you pull, inhale as you return.', 'Hembus nafas semasa menarik, tarik nafas semasa kembali.'],
    mistakes: [['Rocking the torso back and forth.', 'Menggoyang badan ke depan dan belakang.'], ['Shrugging the shoulders toward the ears.', 'Mengangkat bahu ke arah telinga.']],
    safety: ['Do not round the back when reaching forward.', 'Jangan bulatkan belakang semasa menghulur ke hadapan.']
  });
  pat('rear_delt', {
    instr: ['Trains the rear shoulders and upper back, which improves posture and shoulder health.', 'Melatih bahu belakang dan belakang atas, yang memperbaiki postur dan kesihatan bahu.'],
    start: ['Set the weight (cable at face height, or hinge forward holding dumbbells), arms extended in front, shoulders relaxed.', 'Sediakan beban (kabel setinggi muka, atau condong ke hadapan memegang dumbbell), lengan lurus di hadapan, bahu santai.'],
    steps: [['Pull or sweep the arms out and back with the elbows high.', 'Tarik atau sapu lengan ke luar dan belakang dengan siku tinggi.'], ['Squeeze the rear shoulders and upper back.', 'Perah bahu belakang dan belakang atas.'], ['Return slowly to the start.', 'Kembali perlahan ke permulaan.']],
    breath: ['Exhale on the pull, inhale on the return.', 'Hembus nafas semasa menarik, tarik nafas semasa kembali.'],
    mistakes: [['Using too much weight and swinging.', 'Menggunakan beban terlalu berat dan berayun.'], ['Shrugging the traps.', 'Mengangkat trapezius.']],
    safety: ['Light weight and strict form work best for this movement.', 'Beban ringan dan bentuk ketat paling sesuai untuk gerakan ini.']
  });
  pat('shrug', {
    instr: ['A simple isolation for the upper traps.', 'Pengasingan mudah untuk trapezius atas.'],
    start: ['Stand tall holding weights at your sides, arms straight, shoulders relaxed.', 'Berdiri tegak memegang beban di sisi, lengan lurus, bahu santai.'],
    steps: [['Lift the shoulders straight up toward the ears.', 'Angkat bahu terus ke atas ke arah telinga.'], ['Hold the top for one second.', 'Tahan di atas selama satu saat.'], ['Lower slowly to a full stretch.', 'Turun perlahan ke regangan penuh.']],
    breath: ['Exhale up, inhale down.', 'Hembus nafas ke atas, tarik nafas ke bawah.'],
    mistakes: [['Rolling the shoulders in circles.', 'Memutar bahu dalam bulatan.'], ['Bending the elbows to help.', 'Membengkokkan siku untuk membantu.']],
    safety: ['Keep the neck neutral and avoid jerking heavy loads.', 'Kekalkan leher neutral dan elakkan menyentak beban berat.']
  });
  pat('ohp', {
    instr: ['A vertical press that builds the shoulders and triceps.', 'Tekanan menegak yang membina bahu dan trisep.'],
    start: ['Hold the weight at shoulder height, forearms vertical, ribs down and glutes tight.', 'Pegang beban setinggi bahu, lengan bawah menegak, rusuk ke bawah dan punggung diketatkan.'],
    steps: [['Press straight up until the arms are fully extended beside the ears.', 'Tolak terus ke atas sehingga lengan lurus penuh di sisi telinga.'], ['Move the head slightly forward once the weight passes the forehead.', 'Gerakkan kepala sedikit ke hadapan apabila beban melepasi dahi.'], ['Lower to shoulder height under control.', 'Turunkan ke paras bahu dengan terkawal.']],
    breath: ['Brace and exhale on the press, inhale on the way down.', 'Ketatkan perut dan hembus semasa menolak, tarik nafas semasa turun.'],
    mistakes: [['Arching the lower back to push the weight up.', 'Melengkungkan belakang bawah untuk menolak beban.'], ['Pressing the weight in front of the body.', 'Menolak beban di hadapan badan.']],
    safety: ['Stop the set if the lower back arches; reduce the weight or sit with back support.', 'Hentikan set jika belakang bawah melengkung; kurangkan beban atau duduk dengan sandaran.']
  });
  pat('raise', {
    instr: ['An isolation raise for the shoulder muscles.', 'Angkatan pengasingan untuk otot bahu.'],
    start: ['Stand tall, weights at your sides (or in front of thighs), core tight, slight bend in the elbows.', 'Berdiri tegak, beban di sisi (atau di hadapan peha), teras ketat, siku sedikit bengkok.'],
    steps: [['Raise the arms to shoulder height leading with the elbows (to the side or the front).', 'Angkat lengan setinggi bahu dengan siku mendahului (ke sisi atau hadapan).'], ['Pause briefly at the top.', 'Berhenti seketika di atas.'], ['Lower slowly over 2–3 seconds.', 'Turun perlahan dalam 2–3 saat.']],
    breath: ['Exhale up, inhale down.', 'Hembus nafas ke atas, tarik nafas ke bawah.'],
    mistakes: [['Swinging the body to lift the weight.', 'Mengayun badan untuk mengangkat beban.'], ['Lifting above shoulder height and shrugging.', 'Mengangkat melebihi paras bahu dan mengangkat bahu.']],
    safety: ['Use light weights; this small muscle fatigues quickly.', 'Gunakan beban ringan; otot kecil ini cepat letih.']
  });
  pat('curl', {
    instr: ['An isolation curl that builds the biceps.', 'Kerlingan pengasingan yang membina bisep.'],
    start: ['Stand tall, elbows pinned at your sides, arms extended holding the weight with a firm grip.', 'Berdiri tegak, siku melekat di sisi, lengan lurus memegang beban dengan genggaman kukuh.'],
    steps: [['Curl the weight up by bending only at the elbows.', 'Gulung beban ke atas dengan membengkokkan siku sahaja.'], ['Squeeze the biceps at the top.', 'Perah bisep di atas.'], ['Lower slowly until the arms are fully straight.', 'Turun perlahan sehingga lengan lurus penuh.']],
    breath: ['Exhale as you curl, inhale as you lower.', 'Hembus nafas semasa menggulung, tarik nafas semasa turun.'],
    mistakes: [['Swinging the torso to lift the weight.', 'Mengayun badan untuk mengangkat beban.'], ['Letting the elbows drift forward.', 'Membiarkan siku bergerak ke hadapan.']],
    safety: ['Keep the wrists straight and avoid leaning back with heavy loads.', 'Kekalkan pergelangan lurus dan elakkan bersandar dengan beban berat.']
  });
  pat('tri_ext', {
    instr: ['An elbow-extension isolation for the triceps.', 'Pengasingan peluruskan siku untuk trisep.'],
    start: ['Hold the weight with arms extended (overhead, or above the chest while lying), elbows pointing forward and close together.', 'Pegang beban dengan lengan lurus (atas kepala, atau di atas dada semasa baring), siku menghala ke hadapan dan rapat.'],
    steps: [['Bend only at the elbows to lower the weight behind the head (or toward the forehead).', 'Bengkokkan siku sahaja untuk menurunkan beban ke belakang kepala (atau ke arah dahi).'], ['Feel the triceps stretch without letting the elbows flare.', 'Rasa regangan trisep tanpa membiarkan siku terbuka.'], ['Extend the arms back to the start.', 'Luruskan lengan kembali ke permulaan.']],
    breath: ['Inhale on the way down, exhale as you extend.', 'Tarik nafas semasa turun, hembus semasa meluruskan.'],
    mistakes: [['Elbows flaring wide.', 'Siku terbuka luas.'], ['Using a load so heavy the shoulders take over.', 'Menggunakan beban terlalu berat sehingga bahu mengambil alih.']],
    safety: ['Control the weight near the head; use a spotter for lying versions with a barbell.', 'Kawal beban berhampiran kepala; gunakan pengawas untuk versi baring dengan barbell.']
  });
  pat('pushdown', {
    instr: ['A cable triceps isolation with constant tension.', 'Pengasingan trisep kabel dengan ketegangan berterusan.'],
    start: ['Stand facing the high pulley, elbows tucked at your sides, hands holding the bar at chest height.', 'Berdiri menghadap takal tinggi, siku rapat di sisi, tangan memegang palang setinggi dada.'],
    steps: [['Push the bar down until the arms are straight.', 'Tolak palang ke bawah sehingga lengan lurus.'], ['Squeeze the triceps and hold briefly.', 'Perah trisep dan tahan seketika.'], ['Let the bar rise slowly to chest height.', 'Biarkan palang naik perlahan ke paras dada.']],
    breath: ['Exhale on the push, inhale on the return.', 'Hembus nafas semasa menolak, tarik nafas semasa kembali.'],
    mistakes: [['Elbows drifting forward or flaring.', 'Siku bergerak ke hadapan atau terbuka.'], ['Leaning over the bar to push with body weight.', 'Membongkok di atas palang untuk menolak dengan berat badan.']],
    safety: ['Keep the shoulders down and avoid locking the elbows aggressively.', 'Kekalkan bahu ke bawah dan elakkan mengunci siku dengan kasar.']
  });
  pat('dip', {
    instr: ['A bodyweight triceps movement using a bench.', 'Gerakan trisep berat badan menggunakan bangku.'],
    start: ['Sit on the bench edge, hands beside the hips, slide forward so the body is supported by the arms, feet on the floor.', 'Duduk di tepi bangku, tangan di sisi pinggul, gelongsor ke hadapan supaya badan disokong lengan, kaki di lantai.'],
    steps: [['Bend the elbows straight back to lower the body until the upper arms are about parallel to the floor.', 'Bengkokkan siku ke belakang untuk menurunkan badan sehingga lengan atas hampir selari lantai.'], ['Keep the back close to the bench.', 'Kekalkan belakang dekat bangku.'], ['Press up through the palms until the arms are straight.', 'Tolak melalui tapak tangan sehingga lengan lurus.']],
    breath: ['Inhale down, exhale up.', 'Tarik nafas ke bawah, hembus ke atas.'],
    mistakes: [['Dropping too deep and straining the shoulders.', 'Turun terlalu dalam dan menekan bahu.'], ['Shoulders rolling forward.', 'Bahu bergulung ke hadapan.']],
    safety: ['Skip this if it causes front-shoulder pain; choose pushdowns or extensions instead.', 'Langkau jika menyebabkan sakit bahu depan; pilih pushdown atau extension sebagai ganti.']
  });
  pat('wrist', {
    instr: ['A small isolation to strengthen the wrist and forearm muscles.', 'Pengasingan kecil untuk menguatkan otot pergelangan dan lengan bawah.'],
    start: ['Sit with forearms resting on the thighs or bench, wrists hanging over the edge, holding light dumbbells.', 'Duduk dengan lengan bawah di atas peha atau bangku, pergelangan di tepi, memegang dumbbell ringan.'],
    steps: [['Let the weight roll to the fingertips, then curl it back up using the wrist only.', 'Biarkan beban bergolek ke hujung jari, kemudian gulung semula menggunakan pergelangan sahaja.'], ['Squeeze at the top.', 'Perah di atas.'], ['Lower slowly.', 'Turun perlahan.']],
    breath: ['Breathe steadily, no breath-holding.', 'Bernafas dengan stabil, jangan menahan nafas.'],
    mistakes: [['Using the elbows or shoulders.', 'Menggunakan siku atau bahu.'], ['Too heavy – range shrinks.', 'Terlalu berat – julat mengecil.']],
    safety: ['Use light weights and stop for any wrist or elbow pain.', 'Gunakan beban ringan dan berhenti jika sakit pergelangan atau siku.']
  });
  pat('carry', {
    instr: ['A loaded carry that builds grip, traps and trunk stability.', 'Bawaan beban yang membina genggaman, trapezius dan kestabilan batang tubuh.'],
    start: ['Pick up a heavy weight in each hand with a neutral spine, shoulders back and down.', 'Angkat beban berat di setiap tangan dengan tulang belakang neutral, bahu ke belakang dan bawah.'],
    steps: [['Walk with short, controlled steps.', 'Berjalan dengan langkah pendek dan terkawal.'], ['Stay tall – do not lean or sway.', 'Kekal tegak – jangan condong atau bergoyang.'], ['Set the weights down carefully with a hip hinge.', 'Letakkan beban dengan berhati-hati melalui hinge pinggul.']],
    breath: ['Breathe steadily and keep the core braced.', 'Bernafas stabil dan kekalkan teras diketatkan.'],
    mistakes: [['Shrugging toward the ears.', 'Mengangkat bahu ke telinga.'], ['Leaning to one side.', 'Condong ke satu sisi.']],
    safety: ['Clear the walking path and avoid dropping weights on your feet.', 'Pastikan laluan jalan kosong dan elakkan menjatuhkan beban ke kaki.']
  });
  pat('squat', {
    instr: ['The foundation lower-body movement for quads, glutes and trunk strength.', 'Gerakan asas badan bawah untuk kuadrisep, glut dan kekuatan batang tubuh.'],
    start: ['Feet about shoulder width, toes slightly out, chest up, core braced, weight over mid-foot.', 'Kaki selebar bahu, jari kaki sedikit keluar, dada ke atas, teras ketat, berat di tengah tapak kaki.'],
    steps: [['Sit down and back, bending hips and knees together; knees track over the toes.', 'Duduk ke bawah dan belakang, bengkokkan pinggul dan lutut serentak; lutut sejajar jari kaki.'], ['Descend to at least thigh-parallel (or as deep as you can with a neutral spine).', 'Turun sekurang-kurangnya peha selari lantai (atau sedalam mungkin dengan tulang belakang neutral).'], ['Drive through the whole foot to stand, squeezing the glutes at the top.', 'Tolak melalui seluruh tapak kaki untuk berdiri, perah glut di atas.']],
    breath: ['Big breath in and brace before descending; exhale as you pass the hardest point on the way up.', 'Tarik nafas dalam dan ketatkan sebelum turun; hembus apabila melepasi titik paling sukar semasa naik.'],
    mistakes: [['Knees collapsing inward.', 'Lutut jatuh ke dalam.'], ['Heels lifting or the lower back rounding at the bottom.', 'Tumit terangkat atau belakang bawah membulat di bawah.']],
    safety: ['Use safety pins or a rack for barbell squats. Reduce depth if the back rounds.', 'Gunakan pin keselamatan atau rak untuk skuat barbell. Kurangkan kedalaman jika belakang membulat.']
  });
  pat('lunge', {
    instr: ['A single-leg movement that builds the quads and glutes and improves balance.', 'Gerakan sebelah kaki yang membina kuadrisep dan glut serta memperbaiki keseimbangan.'],
    start: ['Take a long stride, feet hip-width apart, torso upright, weights at your sides (if used).', 'Melangkah panjang, kaki selebar pinggul, badan tegak, beban di sisi (jika digunakan).'],
    steps: [['Lower the back knee straight down toward the floor.', 'Turunkan lutut belakang terus ke arah lantai.'], ['Keep the front shin nearly vertical and the front heel down.', 'Kekalkan tulang kering depan hampir menegak dan tumit depan di lantai.'], ['Drive through the front foot to return to the top.', 'Tolak melalui kaki depan untuk kembali ke atas.']],
    breath: ['Inhale on the way down, exhale as you push up.', 'Tarik nafas semasa turun, hembus semasa menolak.'],
    mistakes: [['Short stride that pushes the knee far past the toes.', 'Langkah pendek menyebabkan lutut jauh melepasi jari kaki.'], ['Leaning the torso forward.', 'Badan condong ke hadapan.']],
    safety: ['Use a wall or rack for balance at first. Stop if the front knee hurts.', 'Gunakan dinding atau rak untuk keseimbangan pada mulanya. Berhenti jika lutut depan sakit.']
  });
  pat('leg_press', {
    instr: ['A machine press for the quads and glutes that is easy on the lower back.', 'Tekanan mesin untuk kuadrisep dan glut yang lembut pada belakang bawah.'],
    start: ['Sit with back and hips flat on the pad, feet shoulder-width on the platform, release the safety.', 'Duduk dengan belakang dan pinggul rata pada pad, kaki selebar bahu pada platform, lepaskan kunci keselamatan.'],
    steps: [['Lower the platform until the knees reach about 90° without the hips lifting.', 'Turunkan platform sehingga lutut sekitar 90° tanpa pinggul terangkat.'], ['Push through the whole foot.', 'Tolak melalui seluruh tapak kaki.'], ['Stop just short of locking the knees.', 'Berhenti sebelum mengunci lutut.']],
    breath: ['Inhale on the way down, exhale as you press.', 'Tarik nafas semasa turun, hembus semasa menolak.'],
    mistakes: [['Locking the knees hard at the top.', 'Mengunci lutut dengan keras di atas.'], ['Letting the hips curl off the pad.', 'Pinggul terangkat dari pad.']],
    safety: ['Always set the safety stops; never place hands on the knees to push.', 'Sentiasa tetapkan penahan keselamatan; jangan letak tangan di lutut untuk menolak.']
  });
  pat('leg_ext', {
    instr: ['An isolation exercise for the quadriceps.', 'Latihan pengasingan untuk kuadrisep.'],
    start: ['Sit with the back supported, knees aligned with the machine pivot, shin pad just above the ankles.', 'Duduk dengan belakang disokong, lutut sejajar pangsi mesin, pad betis sedikit di atas buku lali.'],
    steps: [['Extend the knees until the legs are almost straight.', 'Luruskan lutut sehingga kaki hampir lurus.'], ['Squeeze the quads for a second.', 'Perah kuadrisep selama satu saat.'], ['Lower slowly without letting the weight stack crash.', 'Turun perlahan tanpa membiarkan tindanan beban terhempas.']],
    breath: ['Exhale as you extend, inhale as you lower.', 'Hembus nafas semasa meluruskan, tarik nafas semasa turun.'],
    mistakes: [['Swinging with momentum.', 'Berayun dengan momentum.'], ['Lifting the hips off the seat.', 'Mengangkat pinggul dari tempat duduk.']],
    safety: ['Use moderate loads; stop if there is sharp knee pain.', 'Gunakan beban sederhana; berhenti jika sakit tajam di lutut.']
  });
  pat('leg_curl', {
    instr: ['An isolation exercise for the hamstrings.', 'Latihan pengasingan untuk hamstring.'],
    start: ['Lie face down with the pad just above the heels, knees at the edge of the bench, hips pressed down.', 'Baring meniarap dengan pad sedikit di atas tumit, lutut di tepi bangku, pinggul ditekan ke bawah.'],
    steps: [['Curl the heels toward the glutes.', 'Gulung tumit ke arah punggung.'], ['Squeeze the hamstrings at the top.', 'Perah hamstring di atas.'], ['Lower slowly to almost straight legs.', 'Turun perlahan hingga kaki hampir lurus.']],
    breath: ['Exhale on the curl, inhale on the return.', 'Hembus nafas semasa menggulung, tarik nafas semasa kembali.'],
    mistakes: [['Lifting the hips off the bench.', 'Mengangkat pinggul dari bangku.'], ['Dropping the weight quickly.', 'Menjatuhkan beban dengan cepat.']],
    safety: ['Move smoothly; stop if you feel a hamstring cramp or pull.', 'Bergerak lancar; berhenti jika terasa kejang atau tarikan hamstring.']
  });
  pat('hinge', {
    instr: ['A hip-hinge that loads the hamstrings, glutes and lower back.', 'Hinge pinggul yang membebankan hamstring, glut dan belakang bawah.'],
    start: ['Stand tall holding the weight at the thighs, feet hip-width, soft knees, shoulders back.', 'Berdiri tegak memegang beban di peha, kaki selebar pinggul, lutut lembut, bahu ke belakang.'],
    steps: [['Push the hips straight back while the weight slides down the thighs.', 'Tolak pinggul terus ke belakang sambil beban meluncur menuruni peha.'], ['Lower until you feel a strong hamstring stretch with a flat back (about mid-shin).', 'Turun sehingga terasa regangan hamstring kuat dengan belakang rata (sekitar pertengahan betis).'], ['Drive the hips forward to stand tall, squeezing the glutes.', 'Tolak pinggul ke hadapan untuk berdiri tegak, perah glut.']],
    breath: ['Inhale and brace at the top, hold the brace on the way down, exhale as you stand.', 'Tarik nafas dan ketatkan di atas, kekalkan semasa turun, hembus semasa berdiri.'],
    mistakes: [['Rounding the back.', 'Membulatkan belakang.'], ['Bending the knees too much so it becomes a squat.', 'Membengkokkan lutut terlalu banyak sehingga menjadi skuat.']],
    safety: ['Keep the weight close to the legs and stop the descent when the back starts to round.', 'Kekalkan beban dekat dengan kaki dan berhenti turun apabila belakang mula membulat.']
  });
  pat('deadlift', {
    instr: ['A full posterior-chain lift from the floor for glutes, hamstrings, back and grip.', 'Angkatan rantaian belakang penuh dari lantai untuk glut, hamstring, belakang dan genggaman.'],
    start: ['Bar over mid-foot, hips back, grip just outside the knees, chest up, lats tight, spine neutral.', 'Palang di tengah tapak kaki, pinggul ke belakang, pegang di luar lutut, dada ke atas, lat ketat, tulang belakang neutral.'],
    steps: [['Push the floor away, keeping the bar against the legs.', 'Tolak lantai, kekalkan palang rapat dengan kaki.'], ['Once the bar passes the knees, drive the hips forward.', 'Apabila palang melepasi lutut, tolak pinggul ke hadapan.'], ['Stand tall, then lower by hinging the hips back first.', 'Berdiri tegak, kemudian turun dengan menolak pinggul ke belakang dahulu.']],
    breath: ['Big breath and brace before each repetition; exhale at the top.', 'Tarik nafas dalam dan ketatkan sebelum setiap ulangan; hembus di atas.'],
    mistakes: [['Rounding the lower back or jerking the bar off the floor.', 'Membulatkan belakang bawah atau menyentak palang dari lantai.'], ['Bar drifting away from the body.', 'Palang menjauhi badan.']],
    safety: ['Start light and perfect the hinge; stop the set when form breaks down.', 'Mulakan ringan dan sempurnakan hinge; hentikan set apabila bentuk rosak.']
  });
  pat('bridge', {
    instr: ['A hip-extension movement that targets the glutes directly.', 'Gerakan peluruskan pinggul yang menyasarkan glut secara langsung.'],
    start: ['Upper back on the bench (or lying on the floor), feet flat hip-width, knees bent, weight resting on the hips.', 'Belakang atas di bangku (atau baring di lantai), kaki rata selebar pinggul, lutut bengkok, beban di atas pinggul.'],
    steps: [['Drive through the heels and lift the hips until the body forms a straight line from shoulders to knees.', 'Tolak melalui tumit dan angkat pinggul sehingga badan lurus dari bahu ke lutut.'], ['Squeeze the glutes hard for a second.', 'Perah glut dengan kuat selama satu saat.'], ['Lower the hips under control.', 'Turunkan pinggul dengan terkawal.']],
    breath: ['Exhale as you lift, inhale as you lower.', 'Hembus nafas semasa mengangkat, tarik nafas semasa turun.'],
    mistakes: [['Over-arching the lower back at the top.', 'Melengkungkan belakang bawah berlebihan di atas.'], ['Pushing through the toes instead of the heels.', 'Menolak melalui jari kaki bukannya tumit.']],
    safety: ['Pad the bar and secure the bench so it cannot slide.', 'Lapik palang dan pastikan bangku tidak boleh bergelongsor.']
  });
  pat('glute_kick', {
    instr: ['A cable isolation for the glutes.', 'Pengasingan kabel untuk glut.'],
    start: ['Attach the ankle strap, face the machine holding the frame, torso slightly forward, working leg straight.', 'Pasang tali buku lali, menghadap mesin memegang bingkai, badan sedikit ke hadapan, kaki kerja lurus.'],
    steps: [['Kick the working leg back, driving the heel behind you.', 'Sepak kaki kerja ke belakang, tolak tumit ke belakang.'], ['Squeeze the glute without arching the lower back.', 'Perah glut tanpa melengkungkan belakang bawah.'], ['Return slowly.', 'Kembali perlahan.']],
    breath: ['Exhale as you kick, inhale as you return.', 'Hembus nafas semasa menyepak, tarik nafas semasa kembali.'],
    mistakes: [['Swinging with momentum.', 'Berayun dengan momentum.'], ['Rotating the hips open.', 'Memutar pinggul terbuka.']],
    safety: ['Keep the movement small and controlled.', 'Kekalkan gerakan kecil dan terkawal.']
  });
  pat('calf', {
    instr: ['Builds the calf muscles through full ankle range.', 'Membina otot betis melalui julat buku lali penuh.'],
    start: ['Stand with the balls of the feet on the floor or a plate edge, holding weights at your sides.', 'Berdiri dengan bahagian depan tapak kaki di lantai atau tepi plat, memegang beban di sisi.'],
    steps: [['Rise as high as possible onto the toes.', 'Naik setinggi mungkin ke hujung jari kaki.'], ['Pause for a second at the top.', 'Berhenti selama satu saat di atas.'], ['Lower slowly into a deep calf stretch.', 'Turun perlahan ke regangan betis yang dalam.']],
    breath: ['Exhale up, inhale down.', 'Hembus nafas ke atas, tarik nafas ke bawah.'],
    mistakes: [['Bouncing at the bottom.', 'Melantun di bawah.'], ['Short range of motion.', 'Julat gerakan pendek.']],
    safety: ['Hold a rail for balance on single-leg versions.', 'Pegang rel untuk keseimbangan pada versi sebelah kaki.']
  });
  pat('swing', {
    instr: ['An explosive hip hinge that trains glutes, hamstrings and conditioning.', 'Hinge pinggul eksplosif yang melatih glut, hamstring dan stamina.'],
    start: ['Kettlebell on the floor in front of you, hinge to grip it with both hands, hike it back between the legs.', 'Kettlebell di lantai di hadapan, condong untuk memegangnya dengan dua tangan, ayun ke belakang di antara kaki.'],
    steps: [['Snap the hips forward to float the bell to chest height.', 'Hentak pinggul ke hadapan untuk menaikkan kettlebell setinggi dada.'], ['Keep arms relaxed – the hips do the work.', 'Kekalkan lengan santai – pinggul melakukan kerja.'], ['Let it fall back and hinge to catch it between the legs.', 'Biarkan ia jatuh ke belakang dan hinge untuk menyambutnya di antara kaki.']],
    breath: ['Exhale sharply at the top, inhale as the bell drops.', 'Hembus nafas kuat di atas, tarik nafas semasa kettlebell jatuh.'],
    mistakes: [['Squatting the swing or lifting with the arms.', 'Menjadikan ayunan skuat atau mengangkat dengan lengan.'], ['Rounding the back at the bottom.', 'Membulatkan belakang di bawah.']],
    safety: ['Learn the hip hinge with a light bell first and clear the space around you.', 'Pelajari hinge pinggul dengan kettlebell ringan dahulu dan pastikan ruang sekeliling kosong.']
  });
  pat('hip_abd', {
    instr: ['Strengthens the hip abductors and glutes that stabilise the pelvis.', 'Menguatkan abduktor pinggul dan glut yang menstabilkan pelvis.'],
    start: ['Stand tall holding a support, weight on the standing leg, working leg straight.', 'Berdiri tegak memegang sokongan, berat pada kaki berdiri, kaki kerja lurus.'],
    steps: [['Lift the working leg out to the side, toes forward.', 'Angkat kaki kerja ke sisi, jari kaki ke hadapan.'], ['Hold briefly at the top without leaning.', 'Tahan seketika di atas tanpa condong.'], ['Lower slowly.', 'Turun perlahan.']],
    breath: ['Exhale as you lift, inhale as you lower.', 'Hembus nafas semasa mengangkat, tarik nafas semasa turun.'],
    mistakes: [['Leaning the torso to swing the leg higher.', 'Mencondongkan badan untuk mengayun kaki lebih tinggi.'], ['Rotating the foot upward.', 'Memutar kaki ke atas.']],
    safety: ['Hold onto a stable support.', 'Pegang sokongan yang stabil.']
  });
  pat('crunch', {
    instr: ['Flexes the spine to train the abs.', 'Melenturkan tulang belakang untuk melatih otot perut.'],
    start: ['Lie on your back, knees bent, feet flat, hands lightly behind the head or crossed on the chest.', 'Baring terlentang, lutut bengkok, kaki rata, tangan perlahan di belakang kepala atau bersilang di dada.'],
    steps: [['Curl the ribs toward the pelvis, lifting the shoulder blades off the floor.', 'Gulung rusuk ke arah pelvis, angkat tulang belikat dari lantai.'], ['Hold the squeeze for a second.', 'Tahan perahan selama satu saat.'], ['Lower slowly without dropping the head.', 'Turun perlahan tanpa menjatuhkan kepala.']],
    breath: ['Exhale as you curl up, inhale as you lower.', 'Hembus nafas semasa menggulung naik, tarik nafas semasa turun.'],
    mistakes: [['Pulling on the neck.', 'Menarik leher.'], ['Using momentum.', 'Menggunakan momentum.']],
    safety: ['Keep the lower back relaxed on the floor; stop if the neck strains.', 'Kekalkan belakang bawah santai di lantai; berhenti jika leher tegang.']
  });
  pat('plank', {
    instr: ['An isometric hold that builds trunk stability.', 'Tahanan isometrik yang membina kestabilan batang tubuh.'],
    start: ['Forearms (or one forearm for side plank) on the floor, elbows under shoulders, body in a straight line.', 'Lengan bawah (atau satu lengan untuk side plank) di lantai, siku di bawah bahu, badan lurus.'],
    steps: [['Squeeze the glutes and brace the abs as if bracing for a punch.', 'Ketatkan glut dan perut seolah-olah bersedia ditumbuk.'], ['Keep the hips level – no sagging or piking.', 'Kekalkan pinggul sejajar – jangan melorot atau terangkat.'], ['Hold for the target time and rest.', 'Tahan untuk masa sasaran dan berehat.']],
    breath: ['Keep breathing steadily; do not hold your breath.', 'Bernafas stabil; jangan menahan nafas.'],
    mistakes: [['Lower back sagging.', 'Belakang bawah melorot.'], ['Looking up and straining the neck.', 'Mendongak dan menegangkan leher.']],
    safety: ['End the set when the hips drop or the lower back aches.', 'Tamatkan set apabila pinggul jatuh atau belakang bawah sakit.']
  });
  pat('leg_raise', {
    instr: ['Targets the lower abs and hip flexors.', 'Menyasarkan perut bawah dan fleksor pinggul.'],
    start: ['Lie on your back (or hang from a bar), legs together, lower back pressed to the floor or pelvis tilted under.', 'Baring terlentang (atau bergantung pada palang), kaki rapat, belakang bawah ditekan ke lantai atau pelvis dicondongkan.'],
    steps: [['Raise the legs (or knees) while keeping the lower back flat.', 'Angkat kaki (atau lutut) sambil belakang bawah kekal rata.'], ['Curl the pelvis slightly at the top.', 'Gulung pelvis sedikit di atas.'], ['Lower slowly without arching the back.', 'Turun perlahan tanpa melengkungkan belakang.']],
    breath: ['Exhale as you raise, inhale as you lower.', 'Hembus nafas semasa mengangkat, tarik nafas semasa turun.'],
    mistakes: [['Swinging the body for momentum.', 'Mengayun badan untuk momentum.'], ['Arching the lower back.', 'Melengkungkan belakang bawah.']],
    safety: ['Bend the knees to make it easier if the lower back lifts.', 'Bengkokkan lutut untuk memudahkan jika belakang bawah terangkat.']
  });
  pat('rotation', {
    instr: ['Trains the obliques through side-bending or rotation.', 'Melatih oblik melalui bengkok sisi atau putaran.'],
    start: ['Stand or sit tall with core braced, holding the weight in a stable position.', 'Berdiri atau duduk tegak dengan teras ketat, memegang beban dalam posisi stabil.'],
    steps: [['Rotate or bend from the trunk, not the arms.', 'Putar atau bengkok dari batang tubuh, bukan lengan.'], ['Pause at the end of the range.', 'Berhenti di hujung julat.'], ['Return slowly and repeat on the other side.', 'Kembali perlahan dan ulang di sisi lain.']],
    breath: ['Exhale during the effort, inhale as you return.', 'Hembus nafas semasa usaha, tarik nafas semasa kembali.'],
    mistakes: [['Using speed instead of control.', 'Menggunakan kelajuan bukannya kawalan.'], ['Twisting through the lower back only.', 'Memutar melalui belakang bawah sahaja.']],
    safety: ['Use light weights and avoid forced twisting.', 'Gunakan beban ringan dan elakkan putaran paksa.']
  });
  pat('core_stab', {
    instr: ['Teaches the trunk to stay stable while the limbs move.', 'Mengajar batang tubuh kekal stabil semasa anggota bergerak.'],
    start: ['Set up on the floor (on your back or on hands and knees) with the lower back neutral and abs braced.', 'Bersedia di lantai (terlentang atau merangkak) dengan belakang bawah neutral dan perut ketat.'],
    steps: [['Move opposite arm and leg slowly while the trunk stays still.', 'Gerakkan lengan dan kaki bertentangan perlahan sementara batang tubuh tidak bergerak.'], ['Do not let the lower back arch or the hips rotate.', 'Jangan biarkan belakang bawah melengkung atau pinggul berputar.'], ['Return and alternate sides.', 'Kembali dan gilir sisi.']],
    breath: ['Exhale as the limbs extend, inhale as they return.', 'Hembus nafas semasa anggota diluruskan, tarik nafas semasa kembali.'],
    mistakes: [['Moving too fast.', 'Bergerak terlalu laju.'], ['Losing the neutral spine.', 'Kehilangan tulang belakang neutral.']],
    safety: ['Reduce range if the lower back arches.', 'Kurangkan julat jika belakang bawah melengkung.']
  });
  pat('superman', {
    instr: ['Strengthens the spinal erectors and glutes.', 'Menguatkan erektor tulang belakang dan glut.'],
    start: ['Lie face down with arms extended forward and legs straight.', 'Baring meniarap dengan lengan lurus ke hadapan dan kaki lurus.'],
    steps: [['Lift the arms, chest and legs a few centimetres off the floor.', 'Angkat lengan, dada dan kaki beberapa sentimeter dari lantai.'], ['Hold for 1–2 seconds, looking at the floor.', 'Tahan 1–2 saat sambil memandang lantai.'], ['Lower slowly.', 'Turun perlahan.']],
    breath: ['Exhale as you lift, inhale as you lower.', 'Hembus nafas semasa mengangkat, tarik nafas semasa turun.'],
    mistakes: [['Craning the neck upward.', 'Mendongak leher ke atas.'], ['Lifting too high and compressing the lower back.', 'Mengangkat terlalu tinggi dan menekan belakang bawah.']],
    safety: ['Small lifts are enough; stop if there is lower-back pinching.', 'Angkatan kecil memadai; berhenti jika belakang bawah terasa menyepit.']
  });
  pat('fullbody', {
    instr: ['A conditioning movement that loads many muscles and raises heart rate.', 'Gerakan stamina yang membebankan banyak otot dan menaikkan kadar denyutan jantung.'],
    start: ['Stand tall with feet shoulder-width, weights (if any) at shoulders or sides, core braced.', 'Berdiri tegak dengan kaki selebar bahu, beban (jika ada) di bahu atau sisi, teras ketat.'],
    steps: [['Perform the squat or drop phase with control.', 'Lakukan fasa skuat atau turun dengan terkawal.'], ['Drive up powerfully through the legs.', 'Tolak ke atas dengan kuat melalui kaki.'], ['Finish tall and reset before the next repetition.', 'Selesai dengan tegak dan tetapkan semula sebelum ulangan seterusnya.']],
    breath: ['Exhale on the effort, inhale as you reset.', 'Hembus nafas semasa usaha, tarik nafas semasa menetapkan semula.'],
    mistakes: [['Rushing and losing form.', 'Tergesa-gesa dan hilang bentuk.'], ['Rounding the back when tired.', 'Membulatkan belakang apabila penat.']],
    safety: ['Stop the set when form breaks down; choose lighter weights while learning.', 'Hentikan set apabila bentuk rosak; pilih beban lebih ringan semasa belajar.']
  });
  pat('cardio', {
    instr: ['Steady aerobic work for heart health, fat loss and recovery.', 'Kerja aerobik stabil untuk kesihatan jantung, penurunan lemak dan pemulihan.'],
    start: ['Warm up for 3–5 minutes at an easy pace, wear supportive shoes and keep water nearby.', 'Panaskan badan 3–5 minit pada rentak mudah, pakai kasut sokongan dan sediakan air minuman.'],
    steps: [['Build gradually to your target pace or heart-rate zone.', 'Tingkatkan secara beransur ke rentak atau zon denyutan jantung sasaran.'], ['Hold a pace where you can still speak in short sentences (zone 2).', 'Kekalkan rentak di mana anda masih boleh bercakap ayat pendek (zon 2).'], ['Finish with a 3–5 minute cool-down.', 'Akhiri dengan penyejukan 3–5 minit.']],
    breath: ['Breathe rhythmically through nose and mouth; do not hold your breath.', 'Bernafas berirama melalui hidung dan mulut; jangan menahan nafas.'],
    mistakes: [['Starting too fast.', 'Bermula terlalu laju.'], ['Holding the handrails while walking or running.', 'Berpaut pada rel semasa berjalan atau berlari.']],
    safety: ['Stop and rest if you feel chest pain, dizziness or unusual breathlessness, and seek medical advice.', 'Berhenti dan rehat jika terasa sakit dada, pening atau sesak nafas luar biasa, dan dapatkan nasihat perubatan.']
  });
  pat('mobility', {
    instr: ['Active movement through the joint range to prepare the body or ease stiffness.', 'Pergerakan aktif melalui julat sendi untuk menyediakan badan atau melegakan kekakuan.'],
    start: ['Take a comfortable starting position and relax the shoulders and jaw.', 'Ambil posisi permulaan yang selesa dan santaikan bahu dan rahang.'],
    steps: [['Move slowly through the full comfortable range.', 'Bergerak perlahan melalui julat penuh yang selesa.'], ['Pause briefly where the joint feels tight, without forcing.', 'Berhenti seketika di mana sendi terasa ketat, tanpa memaksa.'], ['Repeat 8–10 smooth repetitions per side.', 'Ulang 8–10 ulangan lancar setiap sisi.']],
    breath: ['Inhale to prepare, exhale into the end range.', 'Tarik nafas untuk bersedia, hembus ke hujung julat.'],
    mistakes: [['Rushing through the movement.', 'Tergesa-gesa melalui gerakan.'], ['Forcing past discomfort.', 'Memaksa melepasi ketidakselesaan.']],
    safety: ['Move within pain-free ranges only.', 'Bergerak dalam julat tanpa sakit sahaja.']
  });
  pat('stretch', {
    instr: ['A held stretch that lengthens the target muscle.', 'Regangan tahanan yang memanjangkan otot sasaran.'],
    start: ['Get into position gently and relax the rest of the body.', 'Ambil posisi dengan lembut dan santaikan seluruh badan yang lain.'],
    steps: [['Ease into the stretch until you feel a mild to moderate pull – not pain.', 'Masuk ke regangan perlahan sehingga terasa tarikan ringan hingga sederhana – bukan sakit.'], ['Hold 20–40 seconds while breathing slowly.', 'Tahan 20–40 saat sambil bernafas perlahan.'], ['Release slowly and repeat on the other side.', 'Lepaskan perlahan dan ulang di sisi lain.']],
    breath: ['Slow deep breaths; exhale to deepen the stretch slightly.', 'Nafas dalam perlahan; hembus untuk mendalamkan regangan sedikit.'],
    mistakes: [['Bouncing in the stretch.', 'Melantun dalam regangan.'], ['Stretching into pain.', 'Meregang sehingga sakit.']],
    safety: ['Never push into sharp pain; stretch warm muscles when possible.', 'Jangan tolak ke sakit tajam; regang otot yang sudah panas jika boleh.']
  });

  /* ---------- Exercises ----------
   * [id, en, ms, primary, secondary[], equipment[], diff(b/i/a), type(C/I), pattern, sets, reps, rest(s), anim, note[en,ms]?]
   */
  const RAW = [
    ['db_bench', 'Dumbbell Bench Press', 'Tekan Dada Dumbbell', 'chest', ['triceps', 'shoulders'], ['dumbbell', 'bench'], 'b', 'C', 'press', 3, '8-12', 90, 'bench:db', ['Lower the dumbbells beside the chest with wrists stacked over elbows; elbows about 45–60° from the body.', 'Turunkan dumbbell di sisi dada dengan pergelangan di atas siku; siku sekitar 45–60° dari badan.']],
    ['bb_bench', 'Barbell Bench Press', 'Tekan Dada Barbell', 'chest', ['triceps', 'shoulders'], ['barbell', 'bench'], 'i', 'C', 'press', 4, '6-10', 120, 'bench:bb', ['Unrack with straight arms, touch the bar to the mid-chest, and keep your feet planted.', 'Angkat dari rak dengan lengan lurus, sentuh palang ke tengah dada, dan kekalkan kaki tertanam.']],
    ['db_incline', 'Incline Dumbbell Press', 'Tekan Dumbbell Condong', 'upper_chest', ['shoulders', 'triceps'], ['dumbbell', 'bench'], 'b', 'C', 'press', 3, '8-12', 90, 'bench_incline:db', ['Set the bench to 30–45° – higher angles shift the load onto the shoulders.', 'Tetapkan bangku 30–45° – sudut lebih tinggi memindahkan beban ke bahu.']],
    ['bb_incline', 'Incline Barbell Press', 'Tekan Barbell Condong', 'upper_chest', ['shoulders', 'triceps'], ['barbell', 'bench'], 'i', 'C', 'press', 3, '6-10', 120, 'bench_incline:bb', ['Bar touches the upper chest below the collarbone.', 'Palang menyentuh dada atas di bawah tulang selangka.']],
    ['close_bench', 'Close-Grip Bench Press', 'Tekan Dada Genggaman Rapat', 'triceps', ['chest', 'shoulders'], ['barbell', 'bench'], 'i', 'C', 'press', 3, '6-10', 120, 'bench:bb', ['Hands about shoulder width and elbows tucked close to the ribs to emphasise triceps.', 'Tangan selebar bahu dan siku rapat ke rusuk untuk menekankan trisep.']],
    ['db_fly', 'Dumbbell Fly', 'Fly Dumbbell', 'chest', ['shoulders'], ['dumbbell', 'bench'], 'i', 'I', 'fly', 3, '10-15', 60, 'fly:db', ['Keep a fixed slight elbow bend throughout, like hugging a barrel.', 'Kekalkan siku sedikit bengkok sepanjang gerakan, seperti memeluk tong.']],
    ['incline_fly', 'Incline Dumbbell Fly', 'Fly Dumbbell Condong', 'upper_chest', ['shoulders'], ['dumbbell', 'bench'], 'i', 'I', 'fly', 3, '10-15', 60, '', ['Bench at 30° to bias the upper chest.', 'Bangku 30° untuk menekankan dada atas.']],
    ['cable_fly', 'Cable Crossover', 'Fly Kabel Silang', 'chest', ['shoulders'], ['cable'], 'i', 'I', 'fly', 3, '12-15', 60, '', ['Step forward in a split stance and bring the handles together in front of the chest.', 'Melangkah ke hadapan dalam postur terbelah dan bawa pemegang bersama di hadapan dada.']],
    ['pushup', 'Push-Up', 'Tekan Tubi', 'chest', ['triceps', 'shoulders', 'abs'], ['bodyweight'], 'b', 'C', 'pushup', 3, '8-15', 60, 'pushup', ['Think of screwing your hands into the floor to keep the shoulders stable.', 'Bayangkan memutar tangan ke lantai untuk mengekalkan bahu stabil.']],
    ['incline_pushup', 'Incline Push-Up', 'Tekan Tubi Condong', 'chest', ['triceps', 'shoulders'], ['bench'], 'b', 'C', 'pushup', 3, '10-15', 60, '', ['Hands on the bench make this easier – a great step toward full push-ups.', 'Tangan di bangku menjadikannya lebih mudah – langkah baik ke arah tekan tubi penuh.']],
    ['lat_pulldown', 'Lat Pulldown', 'Tarikan Lat', 'lats', ['biceps', 'back'], ['cable'], 'b', 'C', 'pulldown', 3, '8-12', 90, 'pulldown', ['Imagine pulling your elbows into your back pockets.', 'Bayangkan menarik siku ke poket belakang.']],
    ['pullup', 'Pull-Up', 'Tarik Tubi', 'lats', ['biceps', 'back', 'forearms'], ['pullup'], 'a', 'C', 'pullup', 3, '4-8', 120, 'pullup', ['Overhand grip slightly wider than the shoulders.', 'Genggaman atas sedikit lebih lebar dari bahu.']],
    ['chinup', 'Chin-Up', 'Chin-Up', 'lats', ['biceps', 'back'], ['pullup'], 'i', 'C', 'pullup', 3, '5-8', 120, 'pullup', ['Underhand shoulder-width grip brings the biceps in more.', 'Genggaman bawah selebar bahu melibatkan bisep lebih banyak.']],
    ['neg_pullup', 'Negative Pull-Up', 'Tarik Tubi Negatif', 'lats', ['biceps', 'back'], ['pullup'], 'b', 'C', 'pullup', 3, '3-5', 120, 'pullup', ['Jump or step up to the top and lower for 4–5 seconds. Builds the strength for full pull-ups.', 'Lompat atau naik ke atas dan turun selama 4–5 saat. Membina kekuatan untuk tarik tubi penuh.']],
    ['bb_row', 'Barbell Bent-Over Row', 'Dayung Barbell', 'back', ['lats', 'biceps', 'lower_back'], ['barbell'], 'i', 'C', 'row', 3, '6-10', 120, 'row_bent:bb', ['Pull the bar to the lower ribs; torso stays at a fixed angle.', 'Tarik palang ke rusuk bawah; badan kekal pada sudut tetap.']],
    ['db_row', 'Bent-Over Dumbbell Row', 'Dayung Dumbbell Membongkok', 'back', ['lats', 'biceps'], ['dumbbell'], 'b', 'C', 'row', 3, '8-12', 75, 'row_bent:db', ['Pull both dumbbells toward the hips with a flat back.', 'Tarik kedua-dua dumbbell ke arah pinggul dengan belakang rata.']],
    ['db_row_1', 'One-Arm Dumbbell Row', 'Dayung Dumbbell Sebelah', 'lats', ['back', 'biceps'], ['dumbbell', 'bench'], 'b', 'C', 'row', 3, '8-12', 75, '', ['One hand and knee on the bench for support; pull the dumbbell to the hip.', 'Satu tangan dan lutut di bangku untuk sokongan; tarik dumbbell ke pinggul.']],
    ['cable_row', 'Seated Cable Row', 'Dayung Kabel Duduk', 'back', ['lats', 'biceps'], ['cable'], 'b', 'C', 'cable_row', 3, '10-12', 75, 'row_cable', ['Keep the chest tall and finish with the handle at the lower ribs.', 'Kekalkan dada tegak dan akhiri dengan pemegang di rusuk bawah.']],
    ['face_pull', 'Cable Face Pull', 'Tarik Muka Kabel', 'shoulders', ['back', 'traps'], ['cable'], 'b', 'I', 'rear_delt', 3, '12-15', 60, '', ['Pull the rope to the forehead while rotating the hands outward.', 'Tarik tali ke dahi sambil memutar tangan ke luar.']],
    ['rear_fly', 'Bent-Over Rear Delt Fly', 'Fly Bahu Belakang', 'shoulders', ['back', 'traps'], ['dumbbell'], 'i', 'I', 'rear_delt', 3, '12-15', 60, '', ['Light dumbbells; lead with the elbows and keep the neck long.', 'Dumbbell ringan; elbow mendahului dan leher dipanjangkan.']],
    ['db_shrug', 'Dumbbell Shrug', 'Shrug Dumbbell', 'traps', ['forearms'], ['dumbbell'], 'b', 'I', 'shrug', 3, '10-15', 60, 'shrug:db', ['Straight up and down – no rolling.', 'Naik dan turun lurus – tiada putaran.']],
    ['bb_shrug', 'Barbell Shrug', 'Shrug Barbell', 'traps', ['forearms'], ['barbell'], 'b', 'I', 'shrug', 3, '8-12', 75, '', ['Bar held in front of the thighs; heavy loads are possible so check your grip.', 'Palang dipegang di hadapan peha; beban berat mungkin jadi semak genggaman anda.']],
    ['db_ohp', 'Standing Dumbbell Shoulder Press', 'Tekan Bahu Dumbbell Berdiri', 'shoulders', ['triceps', 'upper_chest'], ['dumbbell'], 'b', 'C', 'ohp', 3, '8-12', 90, 'press_ohp:db', ['Squeeze the glutes so the lower back does not arch.', 'Ketatkan glut supaya belakang bawah tidak melengkung.']],
    ['db_seated_press', 'Seated Dumbbell Shoulder Press', 'Tekan Bahu Dumbbell Duduk', 'shoulders', ['triceps', 'upper_chest'], ['dumbbell', 'bench'], 'b', 'C', 'ohp', 3, '8-12', 90, 'press_seated:db', ['Set the bench to upright with full back support.', 'Tetapkan bangku tegak dengan sokongan belakang penuh.']],
    ['bb_ohp', 'Barbell Overhead Press', 'Tekan Atas Kepala Barbell', 'shoulders', ['triceps', 'upper_chest', 'abs'], ['barbell'], 'i', 'C', 'ohp', 4, '5-8', 120, 'press_ohp:bb', ['Press the bar in a straight line close to the face.', 'Tolak palang dalam garis lurus dekat dengan muka.']],
    ['arnold', 'Arnold Press', 'Tekan Arnold', 'shoulders', ['triceps', 'upper_chest'], ['dumbbell', 'bench'], 'i', 'C', 'ohp', 3, '8-12', 90, 'press_seated:db', ['Rotate the palms from facing you to facing forward as you press.', 'Putar tapak tangan dari menghadap anda ke menghadap hadapan semasa menolak.']],
    ['lat_raise', 'Dumbbell Lateral Raise', 'Angkat Sisi Dumbbell', 'shoulders', ['traps'], ['dumbbell'], 'b', 'I', 'raise', 3, '12-15', 60, 'raise_lat:db', ['Lead with the elbows and tilt the dumbbells as if pouring a jug.', 'Elbow mendahului dan condongkan dumbbell seperti menuang jag.']],
    ['front_raise', 'Dumbbell Front Raise', 'Angkat Depan Dumbbell', 'shoulders', ['upper_chest'], ['dumbbell'], 'b', 'I', 'raise', 3, '10-15', 60, 'raise_front:db', ['Raise to eye level without swinging.', 'Angkat setinggi mata tanpa berayun.']],
    ['db_curl', 'Dumbbell Biceps Curl', 'Kerlingan Bisep Dumbbell', 'biceps', ['forearms'], ['dumbbell'], 'b', 'I', 'curl', 3, '10-12', 60, 'curl:db', ['Rotate the palm upward as you curl.', 'Putar tapak tangan ke atas semasa menggulung.']],
    ['hammer_curl', 'Hammer Curl', 'Kerlingan Tukul', 'biceps', ['forearms'], ['dumbbell'], 'b', 'I', 'curl', 3, '10-12', 60, 'curl:db', ['Palms face each other throughout – also trains the brachialis and forearms.', 'Tapak tangan saling menghadap sepanjang masa – turut melatih brakialis dan lengan bawah.']],
    ['bb_curl', 'Barbell Curl', 'Kerlingan Barbell', 'biceps', ['forearms'], ['barbell'], 'b', 'I', 'curl', 3, '8-12', 75, 'curl:bb', ['Shoulder-width underhand grip; do not lean back.', 'Genggaman bawah selebar bahu; jangan bersandar ke belakang.']],
    ['cable_curl', 'Cable Curl', 'Kerlingan Kabel', 'biceps', ['forearms'], ['cable'], 'b', 'I', 'curl', 3, '10-15', 60, 'curl:bar', ['Constant tension from the cable; keep elbows pinned.', 'Ketegangan berterusan dari kabel; siku kekal melekat.']],
    ['incline_curl', 'Incline Dumbbell Curl', 'Kerlingan Dumbbell Condong', 'biceps', ['forearms'], ['dumbbell', 'bench'], 'i', 'I', 'curl', 3, '10-12', 60, '', ['Lying back on a 45–60° bench stretches the biceps at the bottom.', 'Bersandar pada bangku 45–60° meregangkan bisep di bawah.']],
    ['pushdown', 'Cable Triceps Pushdown', 'Tolakan Trisep Kabel', 'triceps', [], ['cable'], 'b', 'I', 'pushdown', 3, '10-15', 60, 'pushdown', ['Keep the upper arms still and do all the work with the elbows.', 'Kekalkan lengan atas tidak bergerak dan gunakan siku sahaja.']],
    ['oh_ext', 'Overhead Dumbbell Triceps Extension', 'Extension Trisep Atas Kepala', 'triceps', [], ['dumbbell'], 'b', 'I', 'tri_ext', 3, '10-12', 60, 'oh_ext:db', ['Hold one dumbbell with both hands; keep elbows pointing forward.', 'Pegang satu dumbbell dengan kedua-dua tangan; siku menghala ke hadapan.']],
    ['skull', 'Lying Triceps Extension (Skull Crusher)', 'Extension Trisep Baring', 'triceps', [], ['barbell', 'bench'], 'i', 'I', 'tri_ext', 3, '8-12', 75, 'skull:bb', ['Lower the bar toward the forehead or just behind the head.', 'Turunkan palang ke arah dahi atau sedikit di belakang kepala.']],
    ['bench_dip', 'Bench Dip', 'Dip Bangku', 'triceps', ['chest', 'shoulders'], ['bench'], 'b', 'C', 'dip', 3, '8-15', 60, '', ['Keep the hips close to the bench and the chest lifted.', 'Kekalkan pinggul dekat bangku dan dada diangkat.']],
    ['wrist_curl', 'Dumbbell Wrist Curl', 'Kerlingan Pergelangan', 'forearms', [], ['dumbbell', 'bench'], 'b', 'I', 'wrist', 3, '15-20', 45, '', ['Very light weight and full range.', 'Beban sangat ringan dan julat penuh.']],
    ['farmer', "Farmer's Carry", 'Bawaan Petani', 'forearms', ['traps', 'abs', 'glutes'], ['dumbbell'], 'b', 'C', 'carry', 3, '30-40 m', 60, '', ['Walk 30–40 m in a straight line holding heavy dumbbells.', 'Jalan 30–40 m dalam garisan lurus memegang dumbbell berat.']],
    ['bb_squat', 'Barbell Back Squat', 'Skuat Barbell Belakang', 'quads', ['glutes', 'hamstrings', 'lower_back', 'abs'], ['barbell'], 'i', 'C', 'squat', 4, '6-10', 150, 'squat_back', ['Bar sits on the upper traps; keep the elbows under the bar and the core tight.', 'Palang di atas trapezius atas; siku di bawah palang dan teras ketat.']],
    ['front_squat', 'Barbell Front Squat', 'Skuat Barbell Depan', 'quads', ['glutes', 'abs', 'upper_chest'], ['barbell'], 'a', 'C', 'squat', 3, '5-8', 150, 'squat_front:bb', ['Elbows high with the bar resting on the front shoulders.', 'Siku tinggi dengan palang di atas bahu depan.']],
    ['goblet_kb', 'Kettlebell Goblet Squat', 'Skuat Goblet Kettlebell', 'quads', ['glutes', 'abs'], ['kettlebell'], 'b', 'C', 'squat', 3, '10-12', 90, 'squat_goblet:kb', ['Hold the bell at the chest; elbows pass inside the knees at the bottom.', 'Pegang kettlebell di dada; siku melepasi bahagian dalam lutut di bawah.']],
    ['goblet_db', 'Dumbbell Goblet Squat', 'Skuat Goblet Dumbbell', 'quads', ['glutes', 'abs'], ['dumbbell'], 'b', 'C', 'squat', 3, '10-12', 90, 'squat_goblet:db', ['Hold one dumbbell vertically against the chest.', 'Pegang satu dumbbell menegak di dada.']],
    ['bw_squat', 'Bodyweight Squat', 'Skuat Berat Badan', 'quads', ['glutes'], ['bodyweight'], 'b', 'C', 'squat', 3, '12-20', 60, 'squat:none', ['Reach the arms forward for balance.', 'Hulurkan lengan ke hadapan untuk keseimbangan.']],
    ['db_lunge', 'Dumbbell Lunge', 'Lunge Dumbbell', 'quads', ['glutes', 'hamstrings'], ['dumbbell'], 'b', 'C', 'lunge', 3, '8-12 / leg', 75, 'lunge:db', ['Static split stance – lower and rise without stepping.', 'Postur terbelah statik – turun dan naik tanpa melangkah.']],
    ['bw_lunge', 'Bodyweight Lunge', 'Lunge Berat Badan', 'quads', ['glutes', 'hamstrings'], ['bodyweight'], 'b', 'C', 'lunge', 3, '10-12 / leg', 60, 'lunge:none', ['Great for learning balance before adding weights.', 'Bagus untuk belajar keseimbangan sebelum menambah beban.']],
    ['bulgarian', 'Bulgarian Split Squat', 'Skuat Terbelah Bulgaria', 'quads', ['glutes', 'hamstrings'], ['dumbbell', 'bench'], 'i', 'C', 'lunge', 3, '8-10 / leg', 90, '', ['Rear foot on the bench; most of the weight stays on the front leg.', 'Kaki belakang di bangku; kebanyakan berat kekal pada kaki depan.']],
    ['step_up', 'Dumbbell Step-Up', 'Langkah Naik Dumbbell', 'quads', ['glutes'], ['dumbbell', 'bench'], 'b', 'C', 'lunge', 3, '8-12 / leg', 75, '', ['Drive through the heel of the top foot; do not push off the floor leg.', 'Tolak melalui tumit kaki atas; jangan menolak dengan kaki bawah.']],
    ['leg_press', 'Leg Press', 'Leg Press', 'quads', ['glutes', 'hamstrings'], ['legmachine'], 'b', 'C', 'leg_press', 3, '10-15', 90, 'leg_press', ['Feet high on the platform bias glutes; low biases quads.', 'Kaki tinggi pada platform menekankan glut; rendah menekankan kuadrisep.']],
    ['leg_ext', 'Leg Extension', 'Leg Extension', 'quads', [], ['legmachine'], 'b', 'I', 'leg_ext', 3, '12-15', 60, 'leg_ext', ['Pause and squeeze at the top.', 'Berhenti dan perah di atas.']],
    ['leg_curl', 'Lying Leg Curl', 'Leg Curl Baring', 'hamstrings', ['calves'], ['legmachine'], 'b', 'I', 'leg_curl', 3, '10-15', 60, 'leg_curl', ['Slow 3-second lowering builds hamstring strength.', 'Penurunan perlahan 3 saat membina kekuatan hamstring.']],
    ['rdl', 'Romanian Deadlift (Barbell)', 'Deadlift Romania Barbell', 'hamstrings', ['glutes', 'lower_back'], ['barbell'], 'i', 'C', 'hinge', 3, '8-10', 120, 'hinge_rdl:bb', ['Soft knees, bar slides along the thighs, stop at mid-shin.', 'Lutut lembut, palang meluncur di sepanjang peha, berhenti di pertengahan betis.']],
    ['db_rdl', 'Dumbbell Romanian Deadlift', 'Deadlift Romania Dumbbell', 'hamstrings', ['glutes', 'lower_back'], ['dumbbell'], 'b', 'C', 'hinge', 3, '8-12', 90, 'hinge_rdl:db', ['Dumbbells stay close to the legs; the hips travel back, not down.', 'Dumbbell kekal dekat kaki; pinggul bergerak ke belakang, bukan ke bawah.']],
    ['deadlift', 'Conventional Deadlift', 'Deadlift Konvensional', 'glutes', ['hamstrings', 'lower_back', 'traps', 'forearms'], ['barbell'], 'a', 'C', 'deadlift', 3, '4-6', 150, 'hinge_dl:bb', ['Treat each rep as a fresh set-up. Plates must be large enough to start from the floor.', 'Anggap setiap ulangan sebagai persediaan baru. Plat mesti cukup besar untuk bermula dari lantai.']],
    ['good_morning', 'Barbell Good Morning', 'Good Morning Barbell', 'hamstrings', ['glutes', 'lower_back'], ['barbell'], 'a', 'C', 'hinge', 3, '8-10', 120, 'hinge_gm:bb', ['Use light loads and keep the back flat.', 'Gunakan beban ringan dan kekalkan belakang rata.']],
    ['hip_thrust', 'Barbell Hip Thrust', 'Hip Thrust Barbell', 'glutes', ['hamstrings', 'quads'], ['barbell', 'bench'], 'i', 'C', 'bridge', 3, '8-12', 90, 'hip_thrust:bb', ['Chin tucked, shins vertical at the top.', 'Dagu rapat, betis menegak di atas.']],
    ['glute_bridge', 'Glute Bridge', 'Jambatan Glut', 'glutes', ['hamstrings'], ['bodyweight'], 'b', 'I', 'bridge', 3, '12-20', 45, '', ['Floor version – a good beginner glute activator.', 'Versi lantai – pengaktif glut yang baik untuk pemula.']],
    ['cable_kick', 'Cable Glute Kickback', 'Sepakan Glut Kabel', 'glutes', ['hamstrings'], ['cable'], 'b', 'I', 'glute_kick', 3, '12-15 / leg', 60, 'glute_kick', ['Small controlled kick; no lower-back arch.', 'Sepakan kecil terkawal; tiada lengkungan belakang bawah.']],
    ['calf_db', 'Standing Dumbbell Calf Raise', 'Angkat Betis Dumbbell', 'calves', [], ['dumbbell'], 'b', 'I', 'calf', 4, '12-20', 45, 'calf_raise:db', ['Hold a dumbbell at your side and a wall for balance.', 'Pegang dumbbell di sisi dan dinding untuk keseimbangan.']],
    ['calf_bw', 'Bodyweight Calf Raise', 'Angkat Betis Berat Badan', 'calves', [], ['bodyweight'], 'b', 'I', 'calf', 3, '15-25', 45, 'calf_raise:none', ['Stand on a step edge for a bigger range.', 'Berdiri di tepi tangga untuk julat lebih besar.']],
    ['kb_swing', 'Kettlebell Swing', 'Ayunan Kettlebell', 'glutes', ['hamstrings', 'lower_back', 'shoulders'], ['kettlebell'], 'i', 'C', 'swing', 4, '12-20', 60, 'kb_swing', ['Power comes from the hips; the arms only guide.', 'Kuasa datang dari pinggul; lengan hanya mengarah.']],
    ['side_leg', 'Standing Side Leg Raise', 'Angkat Kaki Sisi Berdiri', 'hips', ['glutes'], ['bodyweight'], 'b', 'I', 'hip_abd', 3, '12-15 / leg', 45, 'hip_abd', ['Hold a wall; keep the torso upright.', 'Pegang dinding; kekalkan badan tegak.']],
    ['crunch', 'Crunch', 'Crunch', 'abs', [], ['bodyweight'], 'b', 'I', 'crunch', 3, '12-20', 45, 'crunch', ['Short range: ribs toward pelvis.', 'Julat pendek: rusuk ke arah pelvis.']],
    ['situp', 'Sit-Up', 'Sit-Up', 'abs', ['hips'], ['bodyweight'], 'b', 'C', 'crunch', 3, '10-15', 45, 'situp', ['Full range of motion; anchor the feet if needed.', 'Julat gerakan penuh; ikat kaki jika perlu.']],
    ['cable_crunch', 'Kneeling Cable Crunch', 'Crunch Kabel Melutut', 'abs', [], ['cable'], 'i', 'I', 'crunch', 3, '10-15', 60, '', ['Curl the ribs toward the hips; do not pull with the arms.', 'Gulung rusuk ke arah pinggul; jangan tarik dengan lengan.']],
    ['plank', 'Plank', 'Plank', 'abs', ['shoulders', 'glutes', 'lower_back'], ['bodyweight'], 'b', 'I', 'plank', 3, '30-45 s', 45, 'plank', ['Build time gradually and stop when form drops.', 'Tambah masa secara beransur dan berhenti apabila bentuk merosot.']],
    ['side_plank', 'Side Plank', 'Plank Sisi', 'obliques', ['abs', 'glutes'], ['bodyweight'], 'b', 'I', 'plank', 3, '20-30 s / side', 45, '', ['Stack the feet and keep the hips lifted.', 'Susun kaki dan kekalkan pinggul terangkat.']],
    ['leg_raise', 'Lying Leg Raise', 'Angkat Kaki Baring', 'abs', ['hips'], ['bodyweight'], 'b', 'I', 'leg_raise', 3, '10-15', 45, 'leg_raise_lying', ['Hands under the hips if the lower back lifts.', 'Letak tangan di bawah pinggul jika belakang bawah terangkat.']],
    ['hang_knee', 'Hanging Knee Raise', 'Angkat Lutut Bergantung', 'abs', ['hips', 'forearms'], ['pullup'], 'i', 'I', 'leg_raise', 3, '8-12', 60, 'knee_raise', ['Curl the pelvis up – do not just swing the knees.', 'Gulung pelvis ke atas – jangan hanya mengayun lutut.']],
    ['hang_leg', 'Hanging Leg Raise', 'Angkat Kaki Bergantung', 'abs', ['hips', 'forearms'], ['pullup'], 'a', 'I', 'leg_raise', 3, '6-10', 90, 'leg_raise_hang', ['Straight legs; lift with control and no swing.', 'Kaki lurus; angkat dengan kawalan tanpa ayunan.']],
    ['woodchop', 'Cable Woodchop', 'Woodchop Kabel', 'obliques', ['abs', 'shoulders'], ['cable'], 'b', 'I', 'rotation', 3, '10-12 / side', 60, '', ['Rotate through the trunk and pivot the back foot.', 'Putar melalui batang tubuh dan pangsikan kaki belakang.']],
    ['side_bend', 'Dumbbell Side Bend', 'Bengkok Sisi Dumbbell', 'obliques', [], ['dumbbell'], 'b', 'I', 'rotation', 3, '12-15 / side', 45, 'side_bend:db1', ['One dumbbell; bend straight sideways, not forward.', 'Satu dumbbell; bengkok lurus ke sisi, bukan ke hadapan.']],
    ['russian', 'Russian Twist', 'Putaran Rusia', 'obliques', ['abs'], ['bodyweight'], 'b', 'I', 'rotation', 3, '16-20', 45, '', ['Lean back slightly with a tall chest; rotate the ribs, not just the arms.', 'Bersandar sedikit dengan dada tegak; putar rusuk, bukan hanya lengan.']],
    ['superman', 'Superman', 'Superman', 'lower_back', ['glutes'], ['bodyweight'], 'b', 'I', 'superman', 3, '10-12', 45, 'superman', ['Hold each rep for 1–2 seconds.', 'Tahan setiap ulangan 1–2 saat.']],
    ['bird_dog', 'Bird Dog', 'Bird Dog', 'lower_back', ['glutes', 'abs'], ['bodyweight'], 'b', 'I', 'core_stab', 3, '8-10 / side', 45, '', ['Imagine a glass of water on your lower back.', 'Bayangkan segelas air di belakang bawah.']],
    ['dead_bug', 'Dead Bug', 'Dead Bug', 'abs', ['hips'], ['bodyweight'], 'b', 'I', 'core_stab', 3, '8-10 / side', 45, '', ['Press the lower back into the floor throughout.', 'Tekan belakang bawah ke lantai sepanjang masa.']],
    ['mtn_climber', 'Mountain Climber', 'Pendaki Gunung', 'abs', ['shoulders', 'quads'], ['bodyweight'], 'b', 'C', 'core_stab', 3, '20-30 s', 45, '', ['Steady pace; keep hips low and shoulders over the hands.', 'Rentak stabil; pinggul rendah dan bahu di atas tangan.']],
    ['thruster', 'Dumbbell Thruster', 'Thruster Dumbbell', 'full_body', ['quads', 'shoulders', 'glutes'], ['dumbbell'], 'i', 'C', 'fullbody', 3, '8-12', 90, '', ['Squat then press in one fluid motion.', 'Skuat kemudian tekan dalam satu gerakan lancar.']],
    ['burpee', 'Burpee', 'Burpee', 'full_body', ['chest', 'quads', 'shoulders'], ['bodyweight'], 'i', 'C', 'fullbody', 3, '8-12', 75, '', ['Step back instead of jumping if you are new to the move.', 'Langkah ke belakang bukannya melompat jika anda baru.']],
    ['tm_walk', 'Treadmill Walking', 'Berjalan di Treadmill', 'cardio', ['calves', 'quads'], ['treadmill'], 'b', 'C', 'cardio', 1, '20-40 min', 0, 'walk', ['A low-impact way to build aerobic base.', 'Cara impak rendah untuk membina asas aerobik.']],
    ['incline_walk', 'Incline Treadmill Walk', 'Jalan Condong Treadmill', 'cardio', ['glutes', 'calves'], ['treadmill'], 'b', 'C', 'cardio', 1, '20-40 min', 0, 'incline_walk', ['Try 8–12% incline at 4–5.5 km/h without holding the rails.', 'Cuba kecondongan 8–12% pada 4–5.5 km/j tanpa berpaut pada rel.']],
    ['tm_run', 'Treadmill Running', 'Berlari di Treadmill', 'cardio', ['quads', 'hamstrings', 'calves'], ['treadmill'], 'i', 'C', 'cardio', 1, '15-30 min', 0, 'run', ['Land softly under the hips and keep cadence quick.', 'Mendarat lembut di bawah pinggul dan kekalkan kadens pantas.']],
    ['bike', 'Stationary Bike', 'Basikal Pegun', 'cardio', ['quads', 'hamstrings', 'glutes'], ['bike'], 'b', 'C', 'cardio', 1, '20-45 min', 0, 'bike', ['Set the seat so the knee is slightly bent at the bottom of the pedal stroke.', 'Laraskan tempat duduk supaya lutut sedikit bengkok di bawah kayuhan.']],
    ['jacks', 'Jumping Jacks', 'Lompat Bintang', 'cardio', ['shoulders', 'calves'], ['bodyweight'], 'b', 'C', 'cardio', 3, '30-45 s', 30, 'jacks', ['A simple warm-up or conditioning finisher.', 'Pemanas badan mudah atau penutup stamina.']],
    ['cat_cow', 'Cat-Cow', 'Kucing-Lembu', 'mobility', ['lower_back', 'abs'], ['bodyweight'], 'b', 'I', 'mobility', 2, '8-10', 0, '', ['On hands and knees, alternate arching and rounding the spine.', 'Merangkak, gilir lengkung dan bulatkan tulang belakang.']],
    ['wgs', "World's Greatest Stretch", 'Regangan Terhebat Dunia', 'mobility', ['hips', 'hamstrings', 'back'], ['bodyweight'], 'b', 'C', 'mobility', 2, '5 / side', 0, '', ['Lunge, rotate the chest toward the front knee, then straighten the leg.', 'Lunge, putar dada ke arah lutut depan, kemudian luruskan kaki.']],
    ['arm_circles', 'Arm Circles', 'Bulatan Lengan', 'mobility', ['shoulders'], ['bodyweight'], 'b', 'I', 'mobility', 2, '10 each way', 0, '', ['Start small and gradually enlarge the circles.', 'Mulakan kecil dan besarkan bulatan secara beransur.']],
    ['open_book', 'Thoracic Rotation (Open Book)', 'Putaran Torasik', 'mobility', ['back', 'obliques'], ['bodyweight'], 'b', 'I', 'mobility', 2, '8 / side', 0, '', ['Side-lying; rotate the top arm and chest open while the knees stay together.', 'Baring sisi; putar lengan atas dan dada terbuka sementara lutut kekal rapat.']],
    ['hip_9090', '90/90 Hip Switch', 'Tukar Pinggul 90/90', 'mobility', ['hips', 'glutes'], ['bodyweight'], 'i', 'I', 'mobility', 2, '6-8 / side', 0, '', ['Sit with both knees at 90° and rotate the legs from side to side.', 'Duduk dengan kedua-dua lutut 90° dan putar kaki dari sisi ke sisi.']],
    ['quad_str', 'Standing Quad Stretch', 'Regangan Kuadrisep', 'stretching', ['quads', 'hips'], ['bodyweight'], 'b', 'I', 'stretch', 2, '30 s / side', 0, 'quad_stretch', ['Pull the heel to the glute with knees together, hips tucked.', 'Tarik tumit ke punggung dengan lutut rapat, pinggul dimasukkan.']],
    ['ham_str', 'Standing Hamstring Stretch', 'Regangan Hamstring', 'stretching', ['hamstrings', 'lower_back'], ['bodyweight'], 'b', 'I', 'stretch', 2, '30 s', 0, 'ham_stretch', ['Hinge forward from the hips with soft knees and a long spine.', 'Condong dari pinggul dengan lutut lembut dan tulang belakang panjang.']],
    ['hipflex_str', 'Kneeling Hip Flexor Stretch', 'Regangan Fleksor Pinggul', 'stretching', ['hips', 'quads'], ['bodyweight'], 'b', 'I', 'stretch', 2, '30 s / side', 0, 'hip_flexor', ['Tuck the pelvis and shift forward gently until the front of the hip stretches.', 'Masukkan pelvis dan beralih ke hadapan perlahan sehingga hadapan pinggul meregang.']],
    ['chest_str', 'Doorway Chest Stretch', 'Regangan Dada Pintu', 'stretching', ['chest', 'shoulders'], ['bodyweight'], 'b', 'I', 'stretch', 2, '30 s / side', 0, '', ['Forearm on the door frame at shoulder height; step through gently.', 'Lengan bawah pada bingkai pintu setinggi bahu; melangkah perlahan.']],
    ['child_pose', "Child's Pose", 'Posisi Kanak-Kanak', 'stretching', ['lats', 'lower_back'], ['bodyweight'], 'b', 'I', 'stretch', 2, '30-45 s', 0, '', ['Sit the hips back to the heels and reach the arms forward.', 'Duduk pinggul ke tumit dan hulur lengan ke hadapan.']],
    ['calf_str', 'Wall Calf Stretch', 'Regangan Betis Dinding', 'stretching', ['calves'], ['bodyweight'], 'b', 'I', 'stretch', 2, '30 s / side', 0, '', ['Back heel down, knee straight, lean toward the wall.', 'Tumit belakang di lantai, lutut lurus, condong ke dinding.']],
    ['fig4', 'Figure-4 Glute Stretch', 'Regangan Glut Angka 4', 'stretching', ['glutes', 'hips'], ['bodyweight'], 'b', 'I', 'stretch', 2, '30 s / side', 0, '', ['Cross an ankle over the opposite knee and draw the legs toward the chest.', 'Silangkan buku lali di atas lutut bertentangan dan tarik kaki ke arah dada.']],
    ['tri_str', 'Overhead Triceps Stretch', 'Regangan Trisep', 'stretching', ['triceps', 'lats'], ['bodyweight'], 'b', 'I', 'stretch', 2, '30 s / side', 0, '', ['Elbow overhead; gently press the elbow back with the other hand.', 'Siku di atas kepala; tekan siku ke belakang perlahan dengan tangan lain.']]
  ];

  const DIFF = { b: ['Beginner', 'Pemula'], i: ['Intermediate', 'Pertengahan'], a: ['Advanced', 'Lanjutan'] };
  const TYPE = { C: ['Compound', 'Kompaun'], I: ['Isolation', 'Pengasingan'] };

  const EX = RAW.map(r => {
    const equip = r[5].slice();
    if (equip.includes('barbell') && !equip.includes('plates')) equip.push('plates');
    return { id: r[0], en: r[1], ms: r[2], primary: r[3], secondary: r[4], equip, diff: r[6], type: r[7], pat: r[8], sets: r[9], reps: r[10], rest: r[11], anim: r[12], note: r[13] };
  });
  const BY = {};
  EX.forEach(e => (BY[e.id] = e));

  // Muscle-map region definitions are in the map view; here is the map from region -> muscle ids
  const REGION_MUSCLES = { chest: ['chest', 'upper_chest'], upper_chest: ['upper_chest'] };

  FOS.Data = { MUSCLES, GROUPS, GROUP_NAMES, EQUIPMENT, PAT, EX, BY, DIFF, TYPE, REGION_MUSCLES };
})(window);
