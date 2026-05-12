// Sample rack data
const rackData = {
    front: [
        {
            id: 'sync',
            name: 'Sync Box',
            top: 20,
            left: 20,
            width: 260,
            height: 80,
            ports: [
                { id: 'power', label: 'Military Power', x: 10, y: 50, used: true, type: 'power-circular', message: 'Connects to computer rack power strip' },
                { id: 'serial-small', label: 'Serial Small', x: 30, y: 30, used: true, type: 'serial-small', message: 'Unused' },
                { id: 'serial-wide1', label: 'Serial Wide 1', x: 70, y: 30, used: true, type: 'serial-wide', message: 'Connects to V2 box (MCE Sync In) using a serial cable' },
                { id: 'serial-wide2', label: 'Serial Wide 2', x: 120, y: 30, used: false, type: 'serial-wide', message: 'Unused' },
                { id: 'switch', label: 'Switch', x: 190, y: 30, used: false, type: 'switch-small', message: 'Switch - unused' },
                { id: 'circular1', label: 'Circular 1', x: 210, y: 30, used: true, type: 'circular', message: 'Sync CJ5 TTL IN - connects to the Meinburg Synth port using a BNC cable' },
                { id: 'circular2', label: 'Circular 2', x: 230, y: 30, used: false, type: 'circular', message: 'Unused' },
                { id: 'circular3', label: 'Circular 3', x: 40, y: 60, used: false, type: 'circular', message: 'Unused : DO NOT USE' },
                { id: 'circular4', label: 'Circular 4', x: 60, y: 60, used: true, type: 'circular', message: 'Connects to MCE1 box on cryo using a fiber cable' },
                { id: 'circular5', label: 'Circular 5', x: 80, y: 60, used: true, type: 'circular', message: 'Connects to MCE0 box on cryo using a fiber cable' },
                { id: 'circular6', label: 'Circular 6', x: 100, y: 60, used: false, type: 'circular', message: 'Unused' },
                { id: 'circular7', label: 'Circular 7', x: 120, y: 60, used: false, type: 'circular', message: 'Unused' },
                { id: 'circular8', label: 'Circular 8', x: 140, y: 60, used: false, type: 'circular', message: 'Unused' },
                { id: 'circular9', label: 'Circular 9', x: 160, y: 60, used: false, type: 'circular', message: 'Unused' },
                { id: 'circular10', label: 'Circular 10', x: 180, y: 60, used: false, type: 'circular', message: 'Unused' }
            ]
        },
        {
            id: 'switch',
            name: 'Ethernet Network Switch',
            top: 110,
            left: 20,
            width: 260,
            height: 80,
            ports: [
                // Top row - 12 ethernet ports
                { id: 'eth1', label: 'Ethernet 1', x: 5, y: 30, used: false, type: 'ethernet', message: 'Ethernet port 1' },
                { id: 'eth2', label: 'Ethernet 2', x: 26, y: 30, used: false, type: 'ethernet', message: 'Ethernet port 2' },
                { id: 'eth3', label: 'Ethernet 3', x: 47, y: 30, used: false, type: 'ethernet', message: 'Ethernet port 3' },
                { id: 'eth4', label: 'Ethernet 4', x: 68, y: 30, used: false, type: 'ethernet', message: 'Ethernet port 4' },
                { id: 'eth5', label: 'Ethernet 5', x: 89, y: 30, used: false, type: 'ethernet', message: 'Ethernet port 5' },
                { id: 'eth6', label: 'Ethernet 6', x: 110, y: 30, used: false, type: 'ethernet', message: 'Ethernet port 6' },
                { id: 'eth7', label: 'Ethernet 7', x: 136, y: 30, used: false, type: 'ethernet', message: 'Ethernet port 7' },
                { id: 'eth8', label: 'Ethernet 8', x: 157, y: 30, used: false, type: 'ethernet', message: 'Ethernet port 8' },
                { id: 'eth9', label: 'Ethernet 9', x: 178, y: 30, used: false, type: 'ethernet', message: 'Ethernet port 9' },
                { id: 'eth10', label: 'Ethernet 10', x: 199, y: 30, used: false, type: 'ethernet', message: 'Ethernet port 10' },
                { id: 'eth11', label: 'Ethernet 11', x: 220, y: 30, used: false, type: 'ethernet', message: 'Ethernet port 11' },
                { id: 'eth12', label: 'Ethernet 12', x: 241, y: 30, used: false, type: 'ethernet', message: 'Ethernet port 12' },
                // Bottom row - 12 ethernet ports
                { id: 'eth13', label: 'Ethernet 13', x: 5, y: 60, used: false, type: 'ethernet', message: 'Ethernet port 13' },
                { id: 'eth14', label: 'Ethernet 14', x: 26, y: 60, used: false, type: 'ethernet', message: 'Ethernet port 14' },
                { id: 'eth15', label: 'Ethernet 15', x: 47, y: 60, used: false, type: 'ethernet', message: 'Ethernet port 15' },
                { id: 'eth16', label: 'Ethernet 16', x: 68, y: 60, used: false, type: 'ethernet', message: 'Ethernet port 16' },
                { id: 'eth17', label: 'Ethernet 17', x: 89, y: 60, used: false, type: 'ethernet', message: 'Ethernet port 17' },
                { id: 'eth18', label: 'Ethernet 18', x: 110, y: 60, used: false, type: 'ethernet', message: 'Ethernet port 18' },
                { id: 'eth19', label: 'Ethernet 19', x: 136, y: 60, used: false, type: 'ethernet', message: 'Ethernet port 19' },
                { id: 'eth20', label: 'Ethernet 20', x: 157, y: 60, used: false, type: 'ethernet', message: 'Ethernet port 20' },
                { id: 'eth21', label: 'Ethernet 21', x: 178, y: 60, used: false, type: 'ethernet', message: 'Ethernet port 21' },
                { id: 'eth22', label: 'Ethernet 22', x: 199, y: 60, used: false, type: 'ethernet', message: 'Ethernet port 22' },
                { id: 'eth23', label: 'Ethernet 23', x: 220, y: 60, used: false, type: 'ethernet', message: 'Ethernet port 23' },
                { id: 'eth24', label: 'Ethernet 24', x: 241, y: 60, used: false, type: 'ethernet', message: 'Ethernet port 24' }
            ]
        },
        {
            id: 'time-mce-0',
            name: 'time-MCE-0',
            top: 200,
            left: 20,
            width: 260,
            height: 80,
            ports: [
                { id: 'ssd1', label: 'SSD Bay 1', x: 20, y: 25, used: true, type: 'ssd-bay', message: 'SSD storage bay 1' },
                { id: 'ssd2', label: 'SSD Bay 2', x: 20, y: 43, used: true, type: 'ssd-bay', message: 'SSD storage bay 2' },
                { id: 'usb1', label: 'USB Port 1', x: 125, y: 15, used: false, type: 'usb-vertical', message: 'USB port 1' },
                { id: 'usb2', label: 'USB Port 2', x: 140, y: 15, used: true, type: 'usb-vertical', message: 'Connect to sync box through USB to Serial' },
                { id: 'light1', label: 'Status Light 1', x: 120, y: 40, used: false, type: 'light-circular-green', message: 'Status indicator 1 (Power)' },
                { id: 'light2', label: 'Status Light 2', x: 135, y: 40, used: false, type: 'light-circular', message: 'Status indicator 2' },
                { id: 'light3', label: 'Status Light 3', x: 150, y: 40, used: false, type: 'light-circular', message: 'Status indicator 3' },
                { id: 'power-btn', label: 'Power Button', x: 125, y: 55, used: true, type: 'button-circular', message: 'Power button' },
                { id: 'reset-btn', label: 'Reset Button', x: 140, y: 55, used: true, type: 'button-circular', message: 'Reset button' }
            ]
        },
        {
            id: 'time-mce-1',
            name: 'time-MCE-1',
            top: 290,
            left: 20,
            width: 260,
            height: 80,
            ports: [
                { id: 'ssd1', label: 'SSD Bay 1', x: 20, y: 25, used: true, type: 'ssd-bay', message: 'SSD storage bay 1' },
                { id: 'ssd2', label: 'SSD Bay 2', x: 20, y: 43, used: true, type: 'ssd-bay', message: 'SSD storage bay 2' },
                { id: 'usb1', label: 'USB Port 1', x: 125, y: 15, used: false, type: 'usb-vertical', message: 'USB port 1' },
                { id: 'usb2', label: 'USB Port 2', x: 140, y: 15, used: false, type: 'usb-vertical', message: 'USB port 2' },
                { id: 'light1', label: 'Status Light 1', x: 120, y: 40, used: false, type: 'light-circular-green', message: 'Status indicator 1 (Power)' },
                { id: 'light2', label: 'Status Light 2', x: 135, y: 40, used: false, type: 'light-circular', message: 'Status indicator 2' },
                { id: 'light3', label: 'Status Light 3', x: 150, y: 40, used: false, type: 'light-circular', message: 'Status indicator 3' },
                { id: 'power-btn', label: 'Power Button', x: 125, y: 55, used: false, type: 'button-circular', message: 'Power button' },
                { id: 'reset-btn', label: 'Reset Button', x: 140, y: 55, used: false, type: 'button-circular', message: 'Reset button' }
            ]
        },
        {
            id: 'time-hk',
            name: 'time-HK',
            top: 380,
            left: 20,
            width: 260,
            height: 80,
            ports: [
                { id: 'ssd1', label: 'SSD Bay 1', x: 20, y: 25, used: true, type: 'ssd-bay', message: 'SSD storage bay 1' },
                { id: 'ssd2', label: 'SSD Bay 2', x: 20, y: 43, used: true, type: 'ssd-bay', message: 'SSD storage bay 2' },
                { id: 'usb1', label: 'USB Port 1', x: 125, y: 15, used: true, type: 'usb-vertical', message: 'USB port 1 - Connects to front of V2 using a USB to printer cable' },
                { id: 'usb2', label: 'USB Port 2', x: 140, y: 15, used: true, type: 'usb-vertical', message: 'USB port 2 - Connects to the back of V1' },
                { id: 'light1', label: 'Status Light 1', x: 120, y: 40, used: false, type: 'light-circular-green', message: 'Status indicator 1 (Power)' },
                { id: 'light2', label: 'Status Light 2', x: 135, y: 40, used: false, type: 'light-circular', message: 'Status indicator 2' },
                { id: 'light3', label: 'Status Light 3', x: 150, y: 40, used: false, type: 'light-circular', message: 'Status indicator 3' },
                { id: 'power-btn', label: 'Power Button', x: 125, y: 55, used: false, type: 'button-circular', message: 'Power button' },
                { id: 'reset-btn', label: 'Reset Button', x: 140, y: 55, used: false, type: 'button-circular', message: 'Reset button' }
            ]
        },
        {
            id: 'v1',
            name: 'V1',
            top: 470,
            left: 20,
            width: 260,
            height: 80,
            ports: [
                // Four vertical lights to the left
                { id: 'v1-light1', label: 'Light 1', x: 5, y: 20, used: false, type: 'light-circular', message: 'Status light 1' },
                { id: 'v1-light2', label: 'Light 2', x: 5, y: 32, used: false, type: 'light-circular', message: 'Status light 2' },
                { id: 'v1-light3', label: 'Light 3', x: 5, y: 44, used: false, type: 'light-circular', message: 'Status light 3' },
                { id: 'v1-light4', label: 'Light 4', x: 5, y: 56, used: false, type: 'light-circular', message: 'Status light 4' },
                // 4x8 grid of small circular lights
                { id: 'v1-grid1', label: 'Grid 1', x: 20, y: 20, used: false, type: 'light-circular', message: 'Grid light 1' },
                { id: 'v1-grid2', label: 'Grid 2', x: 30, y: 20, used: false, type: 'light-circular', message: 'Grid light 2' },
                { id: 'v1-grid3', label: 'Grid 3', x: 40, y: 20, used: false, type: 'light-circular', message: 'Grid light 3' },
                { id: 'v1-grid4', label: 'Grid 4', x: 50, y: 20, used: false, type: 'light-circular', message: 'Grid light 4' },
                { id: 'v1-grid5', label: 'Grid 5', x: 60, y: 20, used: false, type: 'light-circular', message: 'Grid light 5' },
                { id: 'v1-grid6', label: 'Grid 6', x: 70, y: 20, used: false, type: 'light-circular', message: 'Grid light 6' },
                { id: 'v1-grid7', label: 'Grid 7', x: 80, y: 20, used: false, type: 'light-circular', message: 'Grid light 7' },
                { id: 'v1-grid8', label: 'Grid 8', x: 90, y: 20, used: false, type: 'light-circular', message: 'Grid light 8' },
                { id: 'v1-grid9', label: 'Grid 9', x: 20, y: 32, used: false, type: 'light-circular', message: 'Grid light 9' },
                { id: 'v1-grid10', label: 'Grid 10', x: 30, y: 32, used: false, type: 'light-circular', message: 'Grid light 10' },
                { id: 'v1-grid11', label: 'Grid 11', x: 40, y: 32, used: false, type: 'light-circular', message: 'Grid light 11' },
                { id: 'v1-grid12', label: 'Grid 12', x: 50, y: 32, used: false, type: 'light-circular', message: 'Grid light 12' },
                { id: 'v1-grid13', label: 'Grid 13', x: 60, y: 32, used: false, type: 'light-circular', message: 'Grid light 13' },
                { id: 'v1-grid14', label: 'Grid 14', x: 70, y: 32, used: false, type: 'light-circular', message: 'Grid light 14' },
                { id: 'v1-grid15', label: 'Grid 15', x: 80, y: 32, used: false, type: 'light-circular', message: 'Grid light 15' },
                { id: 'v1-grid16', label: 'Grid 16', x: 90, y: 32, used: false, type: 'light-circular', message: 'Grid light 16' },
                { id: 'v1-grid17', label: 'Grid 17', x: 20, y: 44, used: false, type: 'light-circular', message: 'Grid light 17' },
                { id: 'v1-grid18', label: 'Grid 18', x: 30, y: 44, used: false, type: 'light-circular', message: 'Grid light 18' },
                { id: 'v1-grid19', label: 'Grid 19', x: 40, y: 44, used: false, type: 'light-circular', message: 'Grid light 19' },
                { id: 'v1-grid20', label: 'Grid 20', x: 50, y: 44, used: false, type: 'light-circular', message: 'Grid light 20' },
                { id: 'v1-grid21', label: 'Grid 21', x: 60, y: 44, used: false, type: 'light-circular', message: 'Grid light 21' },
                { id: 'v1-grid22', label: 'Grid 22', x: 70, y: 44, used: false, type: 'light-circular', message: 'Grid light 22' },
                { id: 'v1-grid23', label: 'Grid 23', x: 80, y: 44, used: false, type: 'light-circular', message: 'Grid light 23' },
                { id: 'v1-grid24', label: 'Grid 24', x: 90, y: 44, used: false, type: 'light-circular', message: 'Grid light 24' },
                { id: 'v1-grid25', label: 'Grid 25', x: 20, y: 56, used: false, type: 'light-circular', message: 'Grid light 25' },
                { id: 'v1-grid26', label: 'Grid 26', x: 30, y: 56, used: false, type: 'light-circular', message: 'Grid light 26' },
                { id: 'v1-grid27', label: 'Grid 27', x: 40, y: 56, used: false, type: 'light-circular', message: 'Grid light 27' },
                { id: 'v1-grid28', label: 'Grid 28', x: 50, y: 56, used: false, type: 'light-circular', message: 'Grid light 28' },
                { id: 'v1-grid29', label: 'Grid 29', x: 60, y: 56, used: false, type: 'light-circular', message: 'Grid light 29' },
                { id: 'v1-grid30', label: 'Grid 30', x: 70, y: 56, used: false, type: 'light-circular', message: 'Grid light 30' },
                { id: 'v1-grid31', label: 'Grid 31', x: 80, y: 56, used: false, type: 'light-circular', message: 'Grid light 31' },
                { id: 'v1-grid32', label: 'Grid 32', x: 90, y: 56, used: false, type: 'light-circular', message: 'Grid light 32' },
                // Two RS-232 ports vertically stacked
                { id: 'v1-rs232-1', label: 'RS-232 1', x: 106, y: 20, used: false, type: 'serial-small', message: 'RS-232 port 1' },
                { id: 'v1-rs232-2', label: 'RS-232 2', x: 106, y: 40, used: false, type: 'serial-small', message: 'RS-232 port 2' },
                // 6 BNC ports - two rows of 3
                { id: 'v1-bnc1', label: 'BNC 1', x: 126, y: 20, used: false, type: 'circular', message: 'BNC port 1' },
                { id: 'v1-bnc2', label: 'BNC 2', x: 141, y: 20, used: false, type: 'circular', message: 'BNC port 2' },
                { id: 'v1-bnc3', label: 'BNC 3', x: 156, y: 20, used: false, type: 'circular', message: 'BNC port 3' },
                { id: 'v1-bnc4', label: 'BNC 4', x: 126, y: 40, used: false, type: 'circular', message: 'BNC port 4' },
                { id: 'v1-bnc5', label: 'BNC 5', x: 141, y: 40, used: false, type: 'circular', message: 'BNC port 5' },
                { id: 'v1-bnc6', label: 'BNC 6', x: 156, y: 40, used: false, type: 'circular', message: 'BNC port 6' },
                // Two BNC ports vertically stacked
                { id: 'v1-bnc7', label: 'BNC 7', x: 176, y: 20, used: false, type: 'circular', message: 'BNC port 7' },
                { id: 'v1-bnc8', label: 'BNC 8', x: 176, y: 40, used: false, type: 'circular', message: 'BNC port 8' },
                // Two ethernet cables vertically stacked
                { id: 'v1-eth1', label: 'Ethernet 1', x: 196, y: 20, used: false, type: 'ethernet', message: 'Ethernet port 1' },
                { id: 'v1-eth2', label: 'Ethernet 2', x: 196, y: 40, used: false, type: 'ethernet', message: 'Ethernet port 2' },
                // Again 6 BNC ports - two rows of 3
                { id: 'v1-bnc9', label: 'BNC 9', x: 216, y: 20, used: false, type: 'circular', message: 'BNC port 9' },
                { id: 'v1-bnc10', label: 'BNC 10', x: 231, y: 20, used: false, type: 'circular', message: 'BNC port 10' },
                { id: 'v1-bnc11', label: 'BNC 11', x: 241, y: 20, used: false, type: 'circular', message: 'BNC port 11' },
                { id: 'v1-bnc12', label: 'BNC 12', x: 216, y: 40, used: false, type: 'circular', message: 'BNC port 12' },
                { id: 'v1-bnc13', label: 'BNC 13', x: 231, y: 40, used: false, type: 'circular', message: 'BNC port 13' },
                { id: 'v1-bnc14', label: 'BNC 14', x: 241, y: 40, used: false, type: 'circular', message: 'BNC port 14' }
            ]
        },
        {
            id: 'v2',
            name: 'V2',
            top: 560,
            left: 20,
            width: 260,
            height: 80
        },
        {
            id: 'power1',
            name: 'Power Strip 1',
            top: 650,
            left: 20,
            width: 260,
            height: 40
        },
        {
            id: 'power2',
            name: 'Power Strip 2',
            top: 700,
            left: 20,
            width: 260,
            height: 40
        }
    ],
    back: [
        {
            id: 'lakeshore',
            name: 'Lakeshore Box',
            top: 20,
            left: 20,
            width: 260,
            height: 80
        },
        {
            id: 'mce0_back',
            name: 'MCE0 Computer (Back)',
            top: 110,
            left: 20,
            width: 260,
            height: 80
        },
        {
            id: 'mce1_back',
            name: 'MCE1 Computer (Back)',
            top: 200,
            left: 20,
            width: 260,
            height: 80
        },
        {
            id: 'hk_back',
            name: 'HK Computer (Back)',
            top: 290,
            left: 20,
            width: 260,
            height: 80
        },
        {
            id: 'lakeshore_thermometry',
            name: 'Lakeshore Thermometry',
            top: 380,
            left: 20,
            width: 120,
            height: 80
        },
        {
            id: 'meinburg',
            name: 'Meinberg Box',
            top: 380,
            left: 160,
            width: 120,
            height: 80
        },
        {
            id: 'v1_v2_power',
            name: 'V1 V2 Power Supply',
            top: 470,
            left: 20,
            width: 260,
            height: 80
        },
        {
            id: 'mce1_power',
            name: 'MCE1 Power Supply',
            top: 560,
            left: 20,
            width: 260,
            height: 80
        },
        {
            id: 'mce0_power',
            name: 'MCE0 Power Supply',
            top: 650,
            left: 20,
            width: 260,
            height: 80
        }
    ]
};

function drawRack(view, containerId) {
    const rackView = document.getElementById(containerId);
    rackView.innerHTML = '<div class="rack"></div>';
    const rack = rackView.querySelector('.rack');

    rackData[view].forEach(box => {
        const boxElement = document.createElement('div');
        boxElement.className = 'box';
        boxElement.style.top = box.top + 'px';
        boxElement.style.left = box.left + 'px';
        boxElement.style.width = box.width + 'px';
        boxElement.style.height = box.height + 'px';
        boxElement.addEventListener('click', () => {
            showBoxDetail(box);
        });

        // Add label to the box
        const labelElement = document.createElement('div');
        labelElement.className = 'box-label';
        labelElement.textContent = box.name;
        boxElement.appendChild(labelElement);

        // Draw ports if they exist
        if (box.ports) {
            box.ports.forEach(port => {
                const portElement = document.createElement('div');
                portElement.className = 'port ' + (port.used ? 'used' : 'unused') + ' ' + (port.type || 'circular');
                portElement.style.left = port.x + 'px';
                portElement.style.top = port.y + 'px';
                portElement.title = port.label;
                // Removed click event listener from main view ports
                boxElement.appendChild(portElement);
            });
        }

        rack.appendChild(boxElement);
    });
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    // Ensure modal is hidden on page load
    document.getElementById('box-detail').classList.add('hidden');
    
    // Draw the racks
    drawRack('front', 'front-rack-view');
    drawRack('back', 'back-rack-view');
});

let currentBox = null;

function showBoxDetail(box) {
    console.log('Showing details for box:', box.name);
    currentBox = box;
    document.getElementById('box-title').textContent = box.name;
    
    document.getElementById('box-detail').classList.remove('hidden');
    drawDetailFrontView(box);
    drawDetailBackView(box);
}

function drawDetailFrontView(box) {
    const detailView = document.getElementById('detail-front-view');
    detailView.innerHTML = '<div class="detail-box"></div>';
    const detailBox = detailView.querySelector('.detail-box');

    // Position the box in the center
    detailBox.style.width = box.width + 'px';
    detailBox.style.height = box.height + 'px';

    if (box.ports) {
        box.ports.forEach(port => {
            const portElement = document.createElement('div');
            portElement.className = 'port ' + (port.used ? 'used' : 'unused') + ' ' + (port.type || 'circular');
            portElement.style.left = port.x + 'px';
            portElement.style.top = port.y + 'px';
            portElement.title = port.label;
            portElement.addEventListener('click', (e) => {
                e.stopPropagation();
                alert(port.message || (port.label + ' - ' + (port.used ? 'Used' : 'Unused')));
            });
            detailBox.appendChild(portElement);
        });
    }
}

function drawDetailBackView(box) {
    const detailView = document.getElementById('detail-back-view');
    
    // Find the corresponding back view box
    let backBox = rackData.back.find(b => 
        b.id === box.id + '_back' ||
        (box.id === 'time-mce-0' && b.id === 'mce0_back') ||
        (box.id === 'time-mce-1' && b.id === 'mce1_back') ||
        (box.id === 'time-hk' && b.id === 'hk_back') ||
        b.id === box.id.replace('_back', '')
    );
    
    if (backBox) {
        // Show the back view box
        detailView.innerHTML = '<div class="detail-box"></div>';
        const detailBox = detailView.querySelector('.detail-box');
        
        // Position the box in the center
        detailBox.style.width = backBox.width + 'px';
        detailBox.style.height = backBox.height + 'px';

        if (backBox.ports) {
            backBox.ports.forEach(port => {
                const portElement = document.createElement('div');
                portElement.className = 'port ' + (port.used ? 'used' : 'unused') + ' ' + (port.type || 'circular');
                portElement.style.left = port.x + 'px';
                portElement.style.top = port.y + 'px';
                portElement.title = port.label;
                portElement.addEventListener('click', (e) => {
                    e.stopPropagation();
                    alert(port.message || (port.label + ' - ' + (port.used ? 'Used' : 'Unused')));
                });
                detailBox.appendChild(portElement);
            });
        }
    } else {
        // Show empty back view
        detailView.innerHTML = '<div class="detail-box empty-back-view"><div class="no-back-view">No back view available</div></div>';
    }
}

// Event listeners for detail modal
document.getElementById('close-detail').addEventListener('click', () => {
    console.log('Close button clicked');
    document.getElementById('box-detail').classList.add('hidden');
});