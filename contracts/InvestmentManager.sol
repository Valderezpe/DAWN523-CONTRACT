// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract InvestmentManager {
    address public owner;
    uint256 public totalInvested;
    uint256 public createdAt;

    struct Client {
        uint256 id;
        string name;
        uint256 value;
        uint256 startDate;
        string walletType;
        address wallet;
        uint256 projectId;
    }

    mapping(uint256 => Client) private clientsById;
    mapping(address => bool) public hasInvested;
    mapping(address => uint256[]) private investedProjectsByWallet;
    mapping(address => mapping(uint256 => bool)) private investedInProject;

    event Invested(address indexed wallet, uint256 projectId, uint256 value, uint256 clientId);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
        totalInvested = 0;
        createdAt = block.timestamp;
    }

    /// @notice Register an investment for the caller
    function invest(
        uint256 clientId,
        string calldata name,
        uint256 value,
        uint256 startDate,
        string calldata walletType,
        uint256 projectId
    ) external {
        require(!investedInProject[msg.sender][projectId], "Already invested in this project");

        Client memory c = Client({
            id: clientId,
            name: name,
            value: value,
            startDate: startDate,
            walletType: walletType,
            wallet: msg.sender,
            projectId: projectId
        });

        clientsById[clientId] = c;

        hasInvested[msg.sender] = true;
        investedProjectsByWallet[msg.sender].push(projectId);
        investedInProject[msg.sender][projectId] = true;

        totalInvested += value;

        emit Invested(msg.sender, projectId, value, clientId);
    }

    /// @notice Returns the total invested amount across all clients
    function getTotalInvested() external view returns (uint256) {
        return totalInvested;
    }

    /// @notice Returns the investment value for a specific client id
    function getInvestmentValue(uint256 clientId) external view returns (uint256) {
        return clientsById[clientId].value;
    }

    /// @notice Returns complete client data for a given id
    function getClient(uint256 clientId) external view returns (
        uint256 id,
        string memory name,
        uint256 value,
        uint256 startDate,
        string memory walletType,
        address wallet,
        uint256 projectId
    ) {
        Client storage c = clientsById[clientId];
        return (c.id, c.name, c.value, c.startDate, c.walletType, c.wallet, c.projectId);
    }

    /// @notice Returns whether a wallet already invested in a given project
    function hasInvestedIn(address wallet, uint256 projectId) external view returns (bool) {
        return investedInProject[wallet][projectId];
    }

    /// @notice Returns the list of project ids a wallet invested in
    function getInvestedProjects(address wallet) external view returns (uint256[] memory) {
        return investedProjectsByWallet[wallet];
    }

    /// @notice Owner can reset totalInvested (example small admin action)
    function resetTotalInvested() external onlyOwner {
        totalInvested = 0;
    }
}
