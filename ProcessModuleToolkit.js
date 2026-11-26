document.addEventListener('DOMContentLoaded', function() {

    /* "Toggle All" checkbox for the Export modules and Upgrade Cleanup lists */
    ['selectedModules', 'upgradeCleanup'].forEach(function(name) {

        var wrap = document.getElementById('wrap_Inputfield_' + name);
        var toggleAll = document.getElementById('Inputfield_' + name + '_toggleAll');
        if(!wrap || !toggleAll) return;

        toggleAll.checked = true;

        wrap.addEventListener('click', function(e) {
            var target = e.target;
            if(!target.matches || !target.matches('input[type=checkbox]')) return;
            if(target === toggleAll) {
                wrap.querySelectorAll('input[type=checkbox]').forEach(function(checkbox) {
                    checkbox.checked = toggleAll.checked;
                });
            }
            else {
                toggleAll.checked = false;
            }
        });

    });

});
