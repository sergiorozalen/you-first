// The questions, in three levels. One per line: who | English | Spanish
//   who: * everybody, or any of n (just met), f (friends), c (a couple).
//   & both answer at once.   @ the same, with a one-minute clock.
// "You" is whoever answers and "I" is whoever reads the question aloud. Both of you answer every question.
const QUESTIONS=`
#1
*|What were you completely sure about at ten that turned out to be wrong?|¿Qué tenías clarísimo a los diez años y resultó que no?
*|What tiny thing can ruin your whole morning?|¿Qué tontería es capaz de estropearte la mañana?
*|What could you talk about for an hour without preparing anything?|¿De qué podrías hablar una hora entera sin prepararte nada?
*|Which smell takes you straight back to another place? Where?|¿Qué olor te lleva directamente a otro sitio? ¿A cuál?
*|What do you only do when nobody’s looking?|¿Qué haces solo cuando no te ve nadie?
*|What’s the best thing you own that cost next to nothing?|¿Qué es lo mejor que tienes que no costó casi nada?
*|What job would you do badly, but very happily?|¿Qué trabajo harías mal, pero con mucha alegría?
*|What did you love as a child that you still secretly love?|¿Qué te encantaba en la infancia y te sigue encantando en secreto?
*|Which rule do you break every time?|¿Qué norma te saltas siempre?
*|Which teacher do you still remember, and why?|¿De qué profe te sigues acordando, y por qué?
*|What do people always come to you for help with?|¿Para qué te pide ayuda siempre la gente?
*|You’ve got a free Tuesday and nobody knows. What do you do with it?|Tienes un martes libre y nadie lo sabe. ¿Qué haces con él?
*|What have you changed your mind about in the last few years?|¿Sobre qué has cambiado de opinión en los últimos años?
*|Which dish tastes of home, and who made it?|¿Qué plato te sabe a casa, y quién lo hacía?
&*|On three, both say where you’d like to wake up tomorrow. Then explain yourselves.|A la de tres, decid a la vez dónde os gustaría despertaros mañana. Luego, explicaos.
@*|You have one minute to find something that annoys you both equally.|Tenéis un minuto para encontrar algo que os ponga de los nervios por igual.
n|What do people get wrong about you at first?|¿En qué se equivoca la gente contigo al principio?
n|What would you be doing right now if you weren’t here?|¿Qué estarías haciendo ahora mismo si no estuvieras aquí?
n|How did you end up living where you live?|¿Cómo acabaste viviendo donde vives?
n|Who chose your name, and do you like it?|¿Quién eligió tu nombre, y te gusta?
n|What should I know before sharing a long car journey with you?|¿Qué debería saber antes de hacer un viaje largo en coche contigo?
nf|What were you like at fifteen? Would we have got on?|¿Cómo eras a los quince? ¿Nos habríamos llevado bien?
fc|What do you remember about the day we met?|¿Qué recuerdas del día que nos conocimos?
fc|What was your first impression of me? The honest version.|¿Cuál fue tu primera impresión de mí? La versión sincera.
fc|Which of our plans went most wrong?|¿Cuál de nuestros planes salió peor?
fc|If we opened a business together, what would it be, and which of us would sink it?|Si montáramos un negocio, ¿de qué sería, y quién lo hundiría?
fc|What do I do that always makes you laugh?|¿Qué hago yo que siempre te hace reír?
fc|What would you never let me choose for you?|¿Qué no me dejarías elegir nunca por ti?
&fc|On three, both point at the one who’d last longer on a desert island. Then argue it out.|A la de tres, señalad quién aguantaría más en una isla desierta. Luego, discutidlo.
c|Which ordinary moment of our week do you like best?|¿Qué momento normal y corriente de nuestra semana te gusta más?
c|What did you tell other people about me at the beginning?|¿Qué contabas de mí a los demás al principio?
c|Which of my habits seemed odd at first, and would you miss it now?|¿Qué manía mía te parecía rara al principio? ¿La echarías de menos ahora?
&c|On three, both say the best trip you’ve ever taken together. Then explain yourselves.|A la de tres, decid a la vez cuál ha sido vuestro mejor viaje. Luego, explicaos.
#2
*|What could you boast about, but don’t?|¿De qué podrías presumir y no presumes?
*|Which decision looked small at the time and changed everything?|¿Qué decisión parecía pequeña y lo cambió todo?
*|Who believed in you before you did?|¿Quién creyó en ti antes que tú?
*|What did you learn by getting it badly wrong?|¿Qué aprendiste a base de meter la pata?
*|When did you last do something you didn’t think you could?|¿Cuándo fue la última vez que hiciste algo que no te creías capaz de hacer?
*|What do you pretend not to care about?|¿Qué finges que te da igual?
*|What did you learn at home that you’d like to unlearn?|¿Qué aprendiste en casa que te gustaría desaprender?
*|What do you need after a bad day? Do you ask for it?|¿Qué necesitas después de un mal día? ¿Lo pides?
*|Which version of yourself do you miss?|¿Qué versión de ti echas de menos?
*|What do you keep putting off, and what are you really avoiding?|¿Qué vas dejando siempre para luego, y qué estás evitando en realidad?
*|Which compliment have you never forgotten?|¿Qué elogio no se te ha olvidado nunca?
*|What does it take for you to trust someone?|¿Qué hace falta para que te fíes de alguien?
*|Where do you feel most like yourself?|¿En qué sitio sientes que eres más tú?
*|What did you want to be, and how do you feel about it now?|¿Qué querías ser de mayor, y cómo lo llevas ahora?
*|What’s the kindest thing a stranger has ever done for you?|¿Qué es lo más amable que ha hecho por ti alguien que no te conocía?
&*|Both finish this sentence without thinking too hard: “I’m in my element when…”|Terminad esta frase sin pensarlo mucho: «Estoy en mi salsa cuando...»
&*|Which is worse, being bored or never stopping? Guess each other’s answer before you give your own.|¿Qué es peor, aburrirse o no parar nunca? Adivinad la respuesta de la otra persona antes de dar la vuestra.
n|What have I said so far that you’d like to hear more about?|¿Qué he contado hasta ahora de lo que te gustaría saber más?
n|What kind of people do you get on with straight away?|¿Con qué tipo de gente te entiendes enseguida?
nf|What does it usually take you months to tell someone?|¿Qué sueles tardar meses en contarle a alguien?
nf|When did you last make a new friend, and how did it happen?|¿Cuándo hiciste tu última amistad nueva, y cómo fue?
f|When did you realise we were really friends?|¿Cuándo te diste cuenta de que lo nuestro era amistad de verdad?
fc|When have I helped you without knowing it?|¿Cuándo te he ayudado sin enterarme?
fc|What do you think I’m too hard on myself about?|¿En qué crees que me exijo demasiado?
fc|How have I changed since we met?|¿En qué he cambiado desde que nos conocemos?
fc|What do we keep saying we’ll do, and never do?|¿Qué decimos siempre que vamos a hacer y nunca hacemos?
c|When do you feel we make a good team?|¿Cuándo sientes que formamos un buen equipo?
c|What did your family teach you about being a couple, without meaning to?|¿Qué te enseñó tu familia sobre la vida en pareja, sin proponérselo?
c|What do I do that makes you feel looked after?|¿Qué hago yo que te hace sentir que te cuido?
c|What did you enjoy before we met that you’d like to take up again?|¿Qué te gustaba hacer antes de conocerme que querrías recuperar?
c|When did you know this was serious?|¿Cuándo supiste que esto iba en serio?
#3
*|What are you afraid people would think if they knew you better?|¿Qué temes que pensaría la gente si te conociera mejor?
*|What do you find hardest to forgive yourself for?|¿Qué es lo que más te cuesta perdonarte?
*|What would it do you good to hear right now?|¿Qué te haría bien escuchar ahora mismo?
*|When do you feel lonely, even with people around?|¿Cuándo sientes soledad aunque haya gente alrededor?
*|Who do you owe a thank you that you’ve never said?|¿A quién le debes un gracias que nunca has dado?
*|What do you hope is different in five years? And what do you hope is exactly the same?|¿Qué esperas que haya cambiado dentro de cinco años? ¿Y qué esperas que siga igual?
*|Which part of yourself are you only now learning to like?|¿Qué parte de ti estás empezando a querer ahora?
*|What do you find it hard to ask for?|¿Qué te cuesta pedir?
*|Which worry do you take to bed with you?|¿Qué preocupación te llevas a la cama?
*|When did you have to be brave, and nobody noticed?|¿Cuándo tuviste que echarle valor y nadie se dio cuenta?
*|What did you give up, and do you think you were right to?|¿A qué renunciaste, y crees que acertaste?
*|If one person could remember just one thing about you, who and what would it be?|Si una sola persona pudiera recordar una sola cosa de ti, ¿quién y qué te gustaría que fuera?
*|What do you do to stop people getting too close?|¿Qué haces para que la gente no se acerque demasiado?
*|What do you understand about me now that you didn’t when we sat down?|¿Qué entiendes de mí ahora que no entendías al sentarnos?
*|What do you wish I’d asked you? Answer that.|¿Qué te habría gustado que te preguntara? Contéstalo.
@*|Look at each other for a whole minute without talking. Laughing is allowed. Then say what went through your mind.|Miraos un minuto entero sin hablar. Reírse está permitido. Luego, contad qué se os ha pasado por la cabeza.
&*|Each say something you’ve liked about the way the other one answers.|Decíos algo que os haya gustado de la forma de contestar de la otra persona.
n|If we met again in a year, what would you love to be able to tell me?|Si nos viéramos dentro de un año, ¿qué te gustaría poder contarme?
n|What were you hoping for when you said yes to this?|¿Qué esperabas cuando dijiste que sí a esto?
n|What do you think we’d argue about if we knew each other better?|¿De qué crees que discutiríamos si nos conociéramos más?
f|When did you want to call me, and didn’t?|¿Cuándo has querido llamarme y no lo has hecho?
f|What would you miss if I moved to the other side of the world?|¿Qué echarías de menos si me fuera a vivir a la otra punta del mundo?
fc|What have we never talked about, and maybe should?|¿De qué no hemos hablado nunca, y quizá deberíamos?
fc|What do you admire in me and have never told me?|¿Qué admiras de mí y no me has dicho nunca?
fc|What do you need from me that you haven’t asked for?|¿Qué necesitas de mí que no me hayas pedido?
fc|What was it like to see me go through a hard time?|¿Cómo viviste tú alguno de mis malos momentos?
c|When did you last feel far away from me, and what brought you back?|¿Cuándo me sentiste lejos por última vez, y qué nos volvió a acercar?
c|What excites you about our future, and what scares you?|¿Qué te ilusiona de nuestro futuro, y qué te asusta?
c|What do you love about us that nobody else sees?|¿Qué es lo que más te gusta de nosotros y no ve nadie más?
c|What would you like us to do more often, and haven’t dared to say?|¿Qué te gustaría que hiciéramos más a menudo y no te has atrevido a decir?
`;
