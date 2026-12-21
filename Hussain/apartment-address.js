(() => {
    const apartmentName = "Krishna Greens Apartment";
    const addressPickers = document.querySelectorAll("[data-apartment-address]");

    addressPickers.forEach((picker) => {
        const blockSelect = picker.querySelector("[data-apartment-block]");
        const floorSelect = picker.querySelector("[data-apartment-floor]");
        const houseSelect = picker.querySelector("[data-apartment-house]");

        const blockPlaceholder = document.createElement("option");
        blockPlaceholder.value = "";
        blockPlaceholder.textContent = "Block";
        blockSelect.append(blockPlaceholder);
        for (let code = 65; code <= 70; code += 1) {
            const block = String.fromCharCode(code);
            blockSelect.add(new Option(block, block));
        }

        const floors = [
            ["G", "Ground floor"],
            ["F", "First floor"],
            ["S", "Second floor"],
            ["T", "Third floor"]
        ];
        const floorPlaceholder = document.createElement("option");
        floorPlaceholder.value = "";
        floorPlaceholder.textContent = "Floor";
        floorSelect.append(floorPlaceholder);
        floors.forEach(([code, name]) => {
            floorSelect.add(new Option(`${code} - ${name}`, code));
        });

        const housePlaceholder = document.createElement("option");
        housePlaceholder.value = "";
        housePlaceholder.textContent = "House no.";
        houseSelect.append(housePlaceholder);
        for (let number = 1; number <= 100; number += 1) {
            const houseNumber = String(number).padStart(3, "0");
            houseSelect.add(new Option(houseNumber, houseNumber));
        }
    });

    window.KaamkaajAddress = {
        getValue(picker) {
            const block = picker.querySelector("[data-apartment-block]").value;
            const floor = picker.querySelector("[data-apartment-floor]").value;
            const houseNumber = picker.querySelector("[data-apartment-house]").value;
            return block && floor && houseNumber
                ? `${apartmentName}, Block ${block}, Floor ${floor}, House ${houseNumber}`
                : "";
        },
        setValue(picker, address) {
            const savedAddress = String(address || "");
            const fullMatch = savedAddress.match(
                /\bBlock\s+([A-F])\s*,\s*Floor\s+([GFST])\s*,\s*House\s+(\d{1,3})\b/i
            );
            const legacyMatch = savedAddress.match(/\b([A-F])\s*-\s*(\d{1,3})\b/i);
            const match = fullMatch || legacyMatch;
            if (!match) return;

            const block = match[1].toUpperCase();
            const floor = fullMatch ? match[2].toUpperCase() : "";
            const houseNumber = Number(fullMatch ? match[3] : match[2]);
            if (houseNumber < 1 || houseNumber > 100) return;

            picker.querySelector("[data-apartment-block]").value = block;
            picker.querySelector("[data-apartment-floor]").value = floor;
            picker.querySelector("[data-apartment-house]").value =
                String(houseNumber).padStart(3, "0");
        }
    };
})();
