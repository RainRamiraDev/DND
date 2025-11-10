//1) recibir la accion del boton y cargar los datos en el formulario usando los datos del CharacterData.json

document.addEventListener('DOMContentLoaded', () => {

    //obtenemos el boton
    const button = document.getElementById('showForm');
    const formcontainer = document.getElementById('formContainer');

    //metodo para elegir los datos aleatoriamente

    function getRandomData(obj){
        const values = Object.values(obj); // convierte el objeto en array de valores
        const index = Math.floor(Math.random() * values.length); // elige uno al azar
        return values[index];
    }

    //agregamos el evento click al boton

    button.addEventListener('click', async () => {
        try{

            //calculamos las tats

            //funcion par atirar el dado
            function rollDice( sides = 6){
                return Math.floor(Math.random() * sides) + 1;
            }

            // metodo par atirar 4d6 y sumar los 3 mejores (traera un numeor entre 3 y 18)
            function rollStats4d6DropLowest(){
                const rolls = [rollDice(), rollDice(), rollDice(), rollDice()];
                rolls.sort((a,b) => a - b); // ordenamos de menor a mayor
                rolls.shift(); // eliminamos el mas bajo
                return rolls.reduce((sum, val) => sum + val, 0); // sumamos los restantes   
            }

            //calculamos el modificador de habilidad
            function statModifier(stat){
                return Math.floor((stat - 10) / 2);
            }

            //generar los 6 stats y devuelve un objeto 
            function generateStats(){
                const stats = {
                        Strength: rollStats4d6DropLowest(),
                        Dexterity: rollStats4d6DropLowest(),
                        Constitution: rollStats4d6DropLowest(),
                        Intelligence: rollStats4d6DropLowest(),
                        Wisdom: rollStats4d6DropLowest(),
                        Charisma: rollStats4d6DropLowest()
                };
                const  modifiers = {};
                for (const [key, value] of Object.entries(stats)){
                    modifiers[key] = statModifier(value);
                }
                return {stats, modifiers};
            }





            //hacemos la carga del archivo json
            const response = await fetch('CharacterData.json');

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
                }

            const text = await response.text();
            const data = JSON.parse(text);    

            //creamos el formulario con los datos aleatorios

            const name = getRandomData(data.Names);
            const race = getRandomData(data.Races);
            const charClass = getRandomData(data.Classes);
            const alignment = getRandomData(data.Alignments);
            const background = getRandomData(data.Backgrounds);
            const traits = getRandomData(data.PersonalityTraits);
            const ideals = getRandomData(data.Ideals);
            const bonds = getRandomData(data.Bonds);
            const flaws = getRandomData(data.Flaws);

            //generamos los stats
            const { stats, modifiers } = generateStats();

           formcontainer.innerHTML = `
                <form class="character-form">
                    <label>Nombre: <input type="text" value="${name}"></label><br>
                    <label>Raza: <input type="text" value="${race}"></label><br>
                    <label>Clase: <input type="text" value="${charClass}"></label><br>
                    <label>Alineamiento: <input type="text" value="${alignment}"></label><br>
                    <label>Trasfondo: <input type="text" value="${background}"></label><br>
                    <label>Rasgos: <input type="text" value="${traits}"></label><br>
                    <label>Ideales: <input type="text" value="${ideals}"></label><br>
                    <label>Vínculos: <input type="text" value="${bonds}"></label><br>
                    <label>Defectos: <input type="text" value="${flaws}"></label><br>

                    <h3>Stats</h3>
                    ${Object.entries(stats).map(([key, val]) => `
                        <div class="stat-line">
                            <label>${key}: <input type="text" value="${val}" readonly></label>
                            <span>Mod: ${modifiers[key] >= 0 ? '+' : ''}${modifiers[key]}</span>
                        </div>
                    `).join('')}
                </form>
            `;
        }
        catch(error){
            console.error('Error loading JSON:', error);
             resultado.innerHTML = '<p style="color:red;">Error loading data.</p>';
        }
    });
});
//2) crear las variables de los stats del pesonaje y llevarlas con un numero random dentro de un rango razonables
