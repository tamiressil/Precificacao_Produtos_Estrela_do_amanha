// Inicialização das variáveis
let ingredients = [];
let selectIngredients = JSON.parse(localStorage.getItem('selectIngredients')) || [];
let savedRecipes = JSON.parse(localStorage.getItem('savedRecipes')) || [];
let editingIndex = null;
let editingIngredientIndex = null;

// Atualiza a lista de ingredientes salvos
function updateselectIngredients() {
    const select = document.getElementById('selectIngredients');
    select.innerHTML = '<option value="">Selecione um ingrediente</option>';
    selectIngredients.forEach((ing, index) => {
        select.innerHTML += `<option value="${index}">${ing.name}</option>`;
    });
}

// Carrega um ingrediente comum
function loadCommonIngredient() {
    const index = document.getElementById('selectIngredients').value;
    if (index !== '') {
        const ing = selectIngredients[index];
        document.getElementById('ingredientName').value = ing.name;
        document.getElementById('ingredientValue').value = ing.value;
        document.getElementById('totalQuantity').value = ing.totalQuantity;
        document.getElementById('totalUnit').value = ing.totalUnit;
        document.getElementById('usedQuantity').value = ing.usedQuantity;
        document.getElementById('usedUnit').value = ing.usedUnit;
    }
}

// Adiciona um novo ingrediente
function addIngredient() {
    const name = document.getElementById('ingredientName').value.trim();
    const value = parseFloat(document.getElementById('ingredientValue').value);
    const totalQuantity = parseFloat(document.getElementById('totalQuantity').value);
    const totalUnit = document.getElementById('totalUnit').value;
    const usedQuantity = parseFloat(document.getElementById('usedQuantity').value);
    const usedUnit = document.getElementById('usedUnit').value;

    console.log('Tentando adicionar ingrediente:', {name, value, totalQuantity, usedQuantity});

    if (name && !isNaN(value) && value > 0 && !isNaN(totalQuantity) && totalQuantity > 0 && !isNaN(usedQuantity) && usedQuantity > 0) {
        const ingredient = { 
            name, 
            value, 
            totalQuantity, 
            totalUnit, 
            usedQuantity, 
            usedUnit 
        };
        ingredients.push(ingredient);
            
        // Adicionar aos ingredientes salvos se não existir
        if (!selectIngredients.find(ing => ing.name.toLowerCase() === name.toLowerCase())) {
            selectIngredients.push(ingredient);
            localStorage.setItem('selectIngredients', JSON.stringify(selectIngredients));
            updateselectIngredients();
        }
            
        updateIngredientList();
        clearIngredientFields();
        document.getElementById('emptyIngredients').classList.add('hidden');
        console.log('Ingrediente adicionado com sucesso:', ingredient);
    } else {
        alert('Preencha todos os campos do ingrediente corretamente. Certifique-se de que os valores são números positivos.');
    }
}

// Atualiza um ingrediente existente
function updateIngredient() {
    const name = document.getElementById('ingredientName').value.trim();
    const value = parseFloat(document.getElementById('ingredientValue').value);
    const totalQuantity = parseFloat(document.getElementById('totalQuantity').value);
    const totalUnit = document.getElementById('totalUnit').value;
    const usedQuantity = parseFloat(document.getElementById('usedQuantity').value);
    const usedUnit = document.getElementById('usedUnit').value;

    if (name && !isNaN(value) && value > 0 && !isNaN(totalQuantity) && totalQuantity > 0 && !isNaN(usedQuantity) && usedQuantity > 0) {
        const ingredient = { 
            name, 
            value, 
            totalQuantity, 
            totalUnit, 
            usedQuantity, 
            usedUnit 
        };
        ingredients[editingIngredientIndex] = ingredient;
            
        updateIngredientList();
        cancelEditIngredient();
        document.getElementById('emptyIngredients').classList.add('hidden');
    } else {
        alert('Preencha todos os campos do ingrediente corretamente. Certifique-se de que os valores são números positivos.');
    }
}

// Edita um ingrediente existente
function editIngredient(index) {
    const ingredient = ingredients[index];
    document.getElementById('ingredientName').value = ingredient.name;
    document.getElementById('ingredientValue').value = ingredient.value;
    document.getElementById('totalQuantity').value = ingredient.totalQuantity;
    document.getElementById('totalUnit').value = ingredient.totalUnit;
    document.getElementById('usedQuantity').value = ingredient.usedQuantity;
    document.getElementById('usedUnit').value = ingredient.usedUnit;
    
    editingIngredientIndex = index;
    
    // Mostrar botões de edição
    document.getElementById('addIngredientBtn').classList.add('hidden');
    document.getElementById('updateIngredientBtn').classList.remove('hidden');
    document.getElementById('cancelEditBtn').classList.remove('hidden');
    
    // Atualizar a lista para destacar o ingrediente sendo editado
    updateIngredientList();
}

// Cancela a edição de ingrediente
function cancelEditIngredient() {
    editingIngredientIndex = null;
    clearIngredientFields();
    
    // Mostrar botão de adicionar novamente
    document.getElementById('addIngredientBtn').classList.remove('hidden');
    document.getElementById('updateIngredientBtn').classList.add('hidden');
    document.getElementById('cancelEditBtn').classList.add('hidden');
    
    // Atualizar a lista para remover o destaque
    updateIngredientList();
}

// Atualiza a lista de ingredientes na interface
function updateIngredientList() {
    const list = document.getElementById('ingredientList');
    list.innerHTML = '<h3>Ingredientes Adicionados:</h3>';
        
    if (ingredients.length === 0) {
        list.innerHTML += `
            <div class="empty-state" id="emptyIngredients">
                <i>🥄</i>
                <p>Nenhum ingrediente adicionado ainda</p>
            </div>
        `;
        return;
    }
        
    ingredients.forEach((ing, index) => {
        const isEditing = index === editingIngredientIndex;
        list.innerHTML += `
            <div class="ingredient-item ${isEditing ? 'editing-ingredient' : ''}" id="ingredient-${index}">
                <div class="ingredient-info">
                    <div class="ingredient-name">${ing.name}</div>
                    <div class="ingredient-details">
                        ${ing.usedQuantity} ${ing.usedUnit} usado(s) de ${ing.totalQuantity} ${ing.totalUnit} (R$ ${ing.value.toFixed(2)})
                    </div>
                </div>
                <div class="ingredient-actions">
                    <button class="btn btn-outline btn-small" onclick="editIngredient(${index})"> Editar</button>
                    <button class="btn btn-danger btn-small" onclick="removeIngredient(${index})"> Remover</button>
                </div>
            </div>
        `;
    });
}

// Remove um ingrediente
function removeIngredient(index) {
    ingredients.splice(index, 1);
    updateIngredientList();
    
    // Se estava editando este ingrediente, cancelar a edição
    if (editingIngredientIndex === index) {
        cancelEditIngredient();
    }
}

// Limpa os campos de ingrediente
function clearIngredientFields() {
    document.getElementById('ingredientName').value = '';
    document.getElementById('ingredientValue').value = '';
    document.getElementById('totalQuantity').value = '';
    document.getElementById('usedQuantity').value = '';
}

// Limpa todos os dados
function clearAll() {
    if (confirm('Tem certeza que deseja limpar todos os dados?')) {
        ingredients = [];
        document.getElementById('recipeNameInput').value = '';
        document.getElementById('packagingValue').value = '';
        document.getElementById('fixedCostsPercent').value = '';
        document.getElementById('variableCosts').value = '';
        document.getElementById('markup').value = '3';
        document.getElementById('yield').value = '';
        updateIngredientList();
        document.getElementById('emptyIngredients').classList.remove('hidden');
        document.getElementById('results').classList.add('hidden');
        document.getElementById('saveRecipeBtn').textContent = 'Salvar Receita';
        document.getElementById('recipeNameSection').classList.remove('edit-mode');
        editingIndex = null;
        
        // Cancelar edição de ingrediente se estiver acontecendo
        cancelEditIngredient();
        
        // Limpar campos de ingrediente também
        clearIngredientFields();
    }
}

// Conversor de unidades para base
function converterParaBase(valor, unidade) {
    switch (unidade.toLowerCase()) {
        case "kg":
            return valor * 1000;
        case "g":
            return valor;
        case "l":
            return valor * 1000;
        case "ml":
            return valor;
        default:
            return valor;
    }
}

// Calcula o preço
function calculatePrice() {
    if (ingredients.length === 0) {
        alert('Adicione pelo menos um ingrediente.');
        return;
    }

    const packagingValue = parseFloat(document.getElementById('packagingValue').value) || 0;
    const fixedCostsPercent = parseFloat(document.getElementById('fixedCostsPercent').value) || 0;
    const variableCosts = parseFloat(document.getElementById('variableCosts').value) || 0;
    const variableType = document.getElementById('variableType').value;
    const markup = parseFloat(document.getElementById('markup').value) || 3;
    const yieldValue = parseFloat(document.getElementById('yield').value);

    if (isNaN(yieldValue) || yieldValue <= 0) {
        alert('Insira um rendimento válido.');
        return;
    }

    let totalIngredients = 0;
    let ingredientCosts = [];

    ingredients.forEach(ing => {
        const qtdTotalConvertida = converterParaBase(ing.totalQuantity, ing.totalUnit);
        const qtdUsadaConvertida = converterParaBase(ing.usedQuantity, ing.usedUnit);
        const custoIngrediente = (ing.value / qtdTotalConvertida) * qtdUsadaConvertida;
        totalIngredients += custoIngrediente;
        ingredientCosts.push({ name: ing.name, cost: custoIngrediente });
    });

    const custoFixo = totalIngredients * (fixedCostsPercent / 100);
    let custoBase = totalIngredients + custoFixo + packagingValue;

    let custoVariavel = 0;
    if (variableType === 'percent') {
        custoVariavel = custoBase * (variableCosts / 100);
    } else {
        custoVariavel = variableCosts;
    }

    const custoBaseFinal = custoBase + custoVariavel;
    const precoVendaTotal = custoBaseFinal * markup;
    const precoUnitario = precoVendaTotal / yieldValue;

    displayResults(totalIngredients, packagingValue, custoFixo, custoVariavel, markup, precoVendaTotal, precoUnitario, ingredientCosts);
}

// Exibe os resultados
function displayResults(totalIngredients, packaging, fixedCosts, variableCosts, markup, totalSalePrice, unitPrice, ingredientCosts) {
    document.getElementById('ingredientsCost').textContent = `R$ ${totalIngredients.toFixed(2)}`;
    document.getElementById('fixedCosts').textContent = `R$ ${fixedCosts.toFixed(2)}`;
    document.getElementById('packagingCost').textContent = `R$ ${packaging.toFixed(2)}`;
    document.getElementById('variableCostsResult').textContent = `R$ ${variableCosts.toFixed(2)}`;
    document.getElementById('unitPrice').textContent = `R$ ${unitPrice.toFixed(2)}`;
    
    document.getElementById('results').classList.remove('hidden');
    document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
}

// Salva a receita
function saveRecipe() {
    if (ingredients.length === 0) {
        alert('Adicione ingredientes antes de salvar a receita.');
        return;
    }
        
    const name = document.getElementById('recipeNameInput').value.trim();
    if (!name) {
        alert('Por favor, insira um nome para a receita.');
        return;
    }

    const recipe = {
        name,
        ingredients: [...ingredients],
        packagingValue: document.getElementById('packagingValue').value,
        fixedCostsPercent: document.getElementById('fixedCostsPercent').value,
        variableCosts: document.getElementById('variableCosts').value,
        variableType: document.getElementById('variableType').value,
        markup: document.getElementById('markup').value,
        yield: document.getElementById('yield').value
    };

    if (editingIndex !== null) {
        savedRecipes[editingIndex] = recipe;
        alert('Receita atualizada com sucesso!');
    } else {
        savedRecipes.push(recipe);
        alert('Receita salva com sucesso!');
    }

    localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
    updateSavedRecipes();
    
    editingIndex = null;
    document.getElementById('saveRecipeBtn').textContent = 'Salvar Receita';
    document.getElementById('recipeNameSection').classList.remove('edit-mode');
}

// Atualiza a lista de receitas salvas
function updateSavedRecipes() {
    const list = document.getElementById('savedRecipesList');
    list.innerHTML = '';
        
    if (savedRecipes.length === 0) {
        list.innerHTML = `
            <div class="empty-state" id="emptyRecipes">
                <i>📋</i>
                <p>Nenhuma receita salva</p>
            </div>
        `;
        return;
    }
        
    savedRecipes.forEach((recipe, index) => {
        list.innerHTML += `
            <div class="recipe-item">
                <div class="recipe-info">
                    <div class="recipe-name">${recipe.name}</div>
                    <div class="recipe-details">${recipe.ingredients.length} ingrediente(s) | Rendimento: ${recipe.yield} unidades</div>
                </div>
                <div class="recipe-actions">
                    <button class="btn btn-outline btn-small" onclick="loadRecipe(${index})">Carregar</button>
                    <button class="btn btn-outline btn-small" onclick="editRecipe(${index})"> Editar
                    </button>
                    <button class="btn btn-danger btn-small" onclick="deleteRecipe(${index})"> Excluir</button>
                </div>
            </div>
        `;
    });
}

// Carrega uma receita salva
function loadRecipe(index) {
    const recipe = savedRecipes[index];
    ingredients = [...recipe.ingredients];
    document.getElementById('recipeNameInput').value = recipe.name;
    document.getElementById('packagingValue').value = recipe.packagingValue;
    document.getElementById('fixedCostsPercent').value = recipe.fixedCostsPercent;
    document.getElementById('variableCosts').value = recipe.variableCosts;
    document.getElementById('variableType').value = recipe.variableType;
    document.getElementById('markup').value = recipe.markup;
    document.getElementById('yield').value = recipe.yield;
    updateIngredientList();
    document.getElementById('emptyIngredients').classList.add('hidden');
        
    editingIndex = null;
    document.getElementById('saveRecipeBtn').textContent = 'Salvar Receita';
    document.getElementById('recipeNameSection').classList.remove('edit-mode');
    
    cancelEditIngredient();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Edita uma receita salva
function editRecipe(index) {
    editingIndex = index;
    const recipe = savedRecipes[index];
    
    ingredients = [...recipe.ingredients];
    document.getElementById('recipeNameInput').value = recipe.name;
    document.getElementById('packagingValue').value = recipe.packagingValue;
    document.getElementById('fixedCostsPercent').value = recipe.fixedCostsPercent;
    document.getElementById('variableCosts').value = recipe.variableCosts;
    document.getElementById('variableType').value = recipe.variableType;
    document.getElementById('markup').value = recipe.markup;
    document.getElementById('yield').value = recipe.yield;
    updateIngredientList();
    document.getElementById('emptyIngredients').classList.add('hidden');
    
    document.getElementById('saveRecipeBtn').textContent = 'Atualizar Receita';
    document.getElementById('recipeNameSection').classList.add('edit-mode');
    
    cancelEditIngredient();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Exclui uma receita salva
function deleteRecipe(index) {
    if (confirm('Tem certeza que deseja excluir esta receita?')) {
        savedRecipes.splice(index, 1);
        localStorage.setItem('savedRecipes', JSON.stringify(savedRecipes));
        updateSavedRecipes();
        
        if (editingIndex === index) {
            editingIndex = null;
            document.getElementById('saveRecipeBtn').textContent = 'Salvar Receita';
            document.getElementById('recipeNameSection').classList.remove('edit-mode');
        }
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    updateselectIngredients();
    updateSavedRecipes();
    
    // Inicializar botões de ingrediente no estado correto
    document.getElementById('updateIngredientBtn').classList.add('hidden');
    document.getElementById('cancelEditBtn').classList.add('hidden');
});
